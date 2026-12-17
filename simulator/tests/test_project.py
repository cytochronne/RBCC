"""Run with python3 -m unittest discover -s tests -v from the project root."""
import unittest,sys,sqlite3,json,math
from contextlib import closing
from collections import defaultdict
from api.state_provider import ROOT,airport as m,catalog as conf,snapshot,wait_at,flight_at
sys.path.insert(0,str(ROOT/'tools'))
from layout import build_map
from catalog import traffic,routes
from scenarios import frames,notices

class AirportTests(unittest.TestCase):
    def test_geometry(self):
        self.assertEqual(m,build_map())
        self.assertEqual(conf['flights'],traffic())
        self.assertEqual(conf['routes'],routes())
        self.assertEqual(len(m['floors']),3)
        self.assertEqual(len(m['connectors']),7)
        self.assertEqual(len(m['nodes']),len({(v['floor_id'],v['x_m'],v['y_m']) for v in m['nodes'].values()}))
        self.assertEqual(len(m['edges']),len({e['edge_id'] for e in m['edges']}))
        for e in m['edges']:
            a,b=m['nodes'][e['from_node']],m['nodes'][e['to_node']]
            p=e['polyline_m']
            self.assertEqual(p[0],[a['x_m'],a['y_m']])
            self.assertEqual(p[-1],[b['x_m'],b['y_m']])
            self.assertEqual(a['floor_id']!=b['floor_id'],bool(e['connector_id']))
            if not e['connector_id']:
                self.assertAlmostEqual(e['distance_m'],sum(map(math.dist,p,p[1:])),delta=.006)
                for A,B in zip(p,p[1:]):
                    for wall in m['walls']:
                        if wall['floor_id']!=a['floor_id']:continue
                        (x0,y),(x1,_)=wall['points_m']
                        if min(A[1],B[1])<=y<=max(A[1],B[1]) and A[1]!=B[1]:
                            x=A[0]+(y-A[1])*(B[0]-A[0])/(B[1]-A[1])
                            self.assertFalse(x0<=x<=x1,(e,wall))
    def test_facility_references(self):
        for id,f in m['facilities'].items():
            for k in ['entrance_node','service_node','exit_node']+(['queue_node'] if f['has_queue'] else []):
                self.assertEqual(m['nodes'][f[k]]['floor_id'],f['floor_id'],id)
            self.assertTrue(f['eligibility'])
        for f in conf['flights'].values():
            for k in ['initial_gate','checkin_counter_group','baggage_drop_group']:
                self.assertIn(f[k],m['facilities'])
            self.assertEqual(sorted(f['deadlines'].values()),list(f['deadlines'].values()))
    def test_access_controls_and_reachability(self):
        def reachable(start,reject):
            adj=defaultdict(list)
            for e in m['edges']:
                if reject(e):continue
                a,b=e['from_node'],e['to_node']
                adj[a].append(b)
                if e['direction']=='bidirectional':adj[b].append(a)
            seen=set()
            stack=[start]
            while stack:
                k=stack.pop()
                if k not in seen:seen.add(k);stack+=adj[k]
            return seen
        for origin in ['M1','D1','D2','P1']:
            public=reachable(origin,lambda e:e['edge_type']=='security')
            self.assertFalse(set(['A560','IM01','G01','G05','CF02']) & public)
            self.assertTrue({'SEC-A','SEC-B'}<=public)
            intl=reachable(origin,lambda e:e['condition']=='domestic_only' or e['edge_type']=='immigration')
            self.assertNotIn('G01',intl)
            wheelchair=reachable(origin,lambda e:not e['step_free'] or e['facility_id'] in ('E1','SEC-B') or e['condition']=='domestic_only')
            self.assertTrue({'PG01','PG05'}<=wheelchair)
        self.assertEqual(set(m['nodes']),reachable('M1',lambda e:False))
    def test_presets(self):
        lookup={}
        for e in m['edges']:
            a,b=e['from_node'],e['to_node']
            lookup[a,b]=e
            if e['direction']=='bidirectional':lookup[b,a]=e
        for r in conf['routes']:
            flight=conf['flights'][r['flight_id']]
            ids=r['nodes'];preset=conf['profiles'][r['profile_id']]
            self.assertEqual('IM01' in ids,flight['immigration_required'])
            self.assertEqual(ids[-1],'P'+flight['initial_gate'])
            self.assertEqual(sum(k.startswith('SEC-') for k in ids),1)
            for pair in zip(ids,ids[1:]):
                self.assertIn(pair,lookup)
                if preset['step_free']:self.assertTrue(lookup[pair]['step_free'])
    def test_all_records(self):
        with closing(sqlite3.connect(ROOT/'data/airport.sqlite')) as db:
            rows=db.execute('SELECT * FROM facility_states ORDER BY scenario_id,timestamp,facility_id').fetchall()
        self.assertEqual(len(rows),3*217*len(m['facilities']))
        self.assertEqual([r[:-1] for r in rows],sorted(frames(m,notices()),key=lambda r:(r[0],r[2],r[1])))
        for sid,k,t,st,n,q,w,y,_,src in rows:
            self.assertGreaterEqual(q,0);self.assertLessEqual(n,m['facilities'][k]['units'])
            self.assertEqual(n==0,st=='closed')
            if st=='closed' or not m['facilities'][k]['has_queue']:self.assertEqual((q,w,y),(0,None,None))
            else:self.assertGreaterEqual(min(w,y),0)
            self.assertEqual(src,'synthetic_scenario')
    def test_interval_boundaries(self):
        for sid in conf['scenarios']:
            for t in ['05:00','12:44','23:00']:
                s=snapshot(sid,t)
                self.assertEqual(s,snapshot(sid,t))
                self.assertEqual(set(s['facilities']),set(m['facilities']))
        self.assertEqual(snapshot('NORMAL_DAY','12:44')['sample'],'12:40')
        for t in ['04:59','23:01','23:60','2:15','bad']:
            with self.assertRaises(ValueError):snapshot('NORMAL_DAY',t)
        with self.assertRaises(KeyError):snapshot('unknown','07:00')
    def test_events(self):
        d='DISRUPTION'
        before=snapshot(d,'12:44')
        self.assertFalse(any(e['target_id']=='E1' for e in before['events']))
        published=snapshot(d,'12:45')
        self.assertTrue(any(e['target_id']=='E1' and e['phase']=='scheduled' for e in published['events']))
        for time,s in [('12:45','open'),('12:49','open'),('12:50','closed'),('13:59','closed'),('14:00','open')]:
            snap=snapshot(d,time)
            for k in ['E1','E1T']:self.assertEqual(snap['facilities'][k]['open_status'],s)
            for e in m['edges']:
                if e['facility_id']=='E1':self.assertEqual(snap['edges'][e['edge_id']],s)
        self.assertEqual(flight_at('FL001',d,'13:02')['gate'],'G01')
        self.assertEqual(flight_at('FL001',d,'13:03')['gate'],'G04')
        self.assertIsNone(wait_at('SEC-B',d,'15:15','realized')['wait_min'])
        self.assertEqual(wait_at('SEC-B',d,'15:45','forecast')['open_status'],'open')
    def test_queue_cases(self):
        for k,t,w in [('SEC-A','10:03',20),('SEC-B','10:08',6),('B01-B03','12:26',10),('B01-B03','12:46',20)]:
            self.assertEqual(wait_at(k,'NORMAL_DAY',t,'realized')['wait_min'],w)
        for k in ['B01-B03','SEC-A','CF02']:
            self.assertGreater(wait_at(k,'PEAK_HOUR','12:40','realized')['wait_min'],wait_at(k,'NORMAL_DAY','12:40','realized')['wait_min'])

if __name__=='__main__':unittest.main()
