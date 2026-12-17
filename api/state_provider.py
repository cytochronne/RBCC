"""Read-only synthetic state provider. No global clock or hidden mutable session."""
from pathlib import Path
from contextlib import closing
import sqlite3,json,re
ROOT=Path(__file__).resolve().parents[1]
def read_json(name):return json.loads((ROOT/'data'/name).read_text(encoding='utf8'))
airport=read_json('airport.json')
catalog=read_json('catalog.json')
def verify(sid,t):
    if sid not in catalog['scenarios']:raise KeyError(sid)
    if not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d',t) or not catalog['start']<=t<=catalog['end']:
        raise ValueError('Use HH:MM between 05:00 and 23:00 inclusive')
    return t[:3]+f'{int(t[3:])//5*5:02}'
def positions(sid,t):
    sample=verify(sid,t)
    with closing(sqlite3.connect((ROOT/'data/airport.sqlite').as_uri()+'?mode=ro',uri=True)) as db:
        db.row_factory=sqlite3.Row
        return {r['facility_id']:dict(r) for r in db.execute('SELECT * FROM facility_states WHERE scenario_id=? AND timestamp=?',(sid,sample))}
def visible(sid,t):
    verify(sid,t)
    return [dict(e,phase=('scheduled' if t<e['effective_at'] else 'ended' if e['until'] and t>=e['until'] else 'active'))
        for e in catalog['events'][sid] if e['published_at']<=t]
def flight_at(id,sid,t):
    f=catalog['flights'][id]
    gate=f['initial_gate']
    for e in visible(sid,t):
        if e['target_id']==id and e['phase']=='active' and e['event_type']=='GATE_CHANGE':gate=e['payload']['new_gate']
    d=f['deadlines']
    status=next((s for key,s in [('checkin_open','scheduled'),('checkin_close','checkin'),('boarding_start','waiting'),
        ('boarding_close','boarding'),('departure','closed')] if t<d[key]),'departed')
    return dict(f,gate=gate,status=status)
def snapshot(sid,t):
    fac=positions(sid,t)
    edge_status={e['edge_id']:fac[e['facility_id']]['open_status'] if e['facility_id'] else e['status'] for e in airport['edges']}
    return dict(time=t,scenario_id=sid,sample=verify(sid,t),date=catalog['date'],version=f"{catalog['version']}:{sid}:{t}",
        events=visible(sid,t),flights={id:flight_at(id,sid,t) for id in catalog['flights']},facilities=fac,edges=edge_status)
def wait_at(id,sid,t,mode):
    r=positions(sid,t)[id];f=airport['facilities'][id]
    if mode not in ('forecast','realized'):raise ValueError('mode must be forecast or realized')
    return dict(facility_id=id,scenario_id=sid,arrival=t,sample=r['timestamp'],open_status=r['open_status'],has_queue=f['has_queue'],
        mode=mode,wait_min=r['mock_'+mode+'_wait_min'],service_min=f['processing_min'],data_source=r['data_source'])
