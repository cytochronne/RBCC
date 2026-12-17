"""Run python3 tools/build.py. Requires only the Python standard library."""
import sqlite3,json,csv,sys
from pathlib import Path
from layout import build_map
from catalog import traffic,profiles,processes,routes
from scenarios import SCENARIOS,notices,frames
ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/'data'
def compact(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':'))
def save(name,obj):
    (DATA/name).write_text(json.dumps(obj,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
def main():
    m=build_map()
    ev=notices()
    config=dict(date='2026-12-17',version='1.0',start='05:00',end='23:00',step_min=5,
        scenarios=SCENARIOS,flights=traffic(),profiles=profiles(),routes=routes(),processes=processes(),events=ev)
    save('airport.json',m);save('catalog.json',config)
    db=sqlite3.connect(DATA/'airport.sqlite')
    db.executescript('''
        DROP TABLE IF EXISTS facility_states;
        CREATE TABLE facility_states(scenario_id TEXT,facility_id TEXT,timestamp TEXT,open_status TEXT,active_units INTEGER,
            queue_count_display INTEGER,mock_forecast_wait_min INTEGER,mock_realized_wait_min INTEGER,status_note TEXT,
            data_source TEXT DEFAULT 'synthetic_scenario',PRIMARY KEY(scenario_id,timestamp,facility_id)) WITHOUT ROWID;
        CREATE INDEX state_by_facility ON facility_states(scenario_id,facility_id,timestamp);
        DROP TABLE IF EXISTS events;
        CREATE TABLE events(event_id TEXT PRIMARY KEY,scenario_id TEXT,event_type TEXT,target_id TEXT,published_at TEXT,
           effective_at TEXT,until TEXT,title TEXT,payload TEXT);
    ''')
    for name in ['nodes','edges','facilities','zones','floors','connectors','flights','routes','profiles']:
        obj=m[name] if name in m else config[name]
        db.execute('DROP TABLE IF EXISTS '+name)
        db.execute('CREATE TABLE '+name+' (id TEXT PRIMARY KEY, data TEXT)')
        for row in obj.values() if isinstance(obj,dict) else obj:
            db.execute('INSERT INTO '+name+' VALUES (?,?)',(next(iter(row.values())),compact(row)))
    for block in ev.values():
        for e in block:db.execute('INSERT INTO events VALUES (?,?,?,?,?,?,?,?,?)',(*list(e.values())[:-1],compact(e['payload'])))
    rows=list(frames(m,ev))
    db.executemany("INSERT INTO facility_states VALUES (?,?,?,?,?,?,?,?,?,'synthetic_scenario')",rows)
    db.commit();db.execute('VACUUM');db.close()
    with (DATA/'facility_states.csv').open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f)
        w.writerow('scenario_id facility_id timestamp open_status active_units queue_count_display mock_forecast_wait_min mock_realized_wait_min status_note data_source'.split())
        for row in rows:w.writerow([*row,'synthetic_scenario'])
    # Lossless run-length encoding of the same table for the single-file browser build.
    packed={k:{} for k in SCENARIOS}
    for sid,k,t,*attrs in rows:
        arr=packed[sid].setdefault(k,[])
        if not arr or arr[-1][1:]!=attrs:arr.append([t,*attrs])
    bundle=dict(airport=m,**config,states=packed)
    web=ROOT/'web'
    if (web/'index.html').exists():
        s=(web/'index.html').read_text(encoding='utf8')
        for key in ['style.css','map.js','model.js','app.js','icons.js']:
            s=s.replace('/*'+key+'*/',(web/key).read_text(encoding='utf8'))
        s=s.replace('/*DATA*/',compact(bundle).replace('</','<\\/'))
        (ROOT/'AirportSim.html').write_text(s,encoding='utf8')
    print('Generated',len(rows),'facility snapshots')
if __name__=='__main__':main()
