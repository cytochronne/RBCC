"""Editable keyframes and operational notices for a single fictional day."""
from catalog import minutes,clock
import math
SCENARIOS={'NORMAL_DAY':'正常','PEAK_HOUR':'高峰','DISRUPTION':'异常'}
# Minute(s) waited by a new arrival. No stochastic arrivals or queue simulation.
CURVES={
'SEC-A': '05:00=2 06:00=3 08:00=8 09:40=7 10:00=20 10:10=20 10:40=5 12:00=8 12:10=11 12:30=16 12:40=12 12:55=12 13:20=10 15:00=6 18:00=12 20:00=4 23:00=2',
'SEC-B': '05:00=3 08:00=12 09:00=9 10:00=6 10:10=6 11:30=10 12:00=7 12:30=6 12:40=4 13:00=4 13:30=12 15:00=5 17:30=16 19:00=8 23:00=2',
'B01-B03':'05:00=2 07:30=16 09:30=7 11:20=5 12:00=7 12:25=10 12:30=10 12:45=20 12:55=21 13:30=9 15:00=5 17:00=15 21:00=3 23:00=1',
'checkin':'05:00=5 07:00=16 10:00=6 12:00=10 12:40=17 14:00=8 17:30=18 20:00=6 23:00=2',
'IM01':'05:00=1 08:30=9 11:30=4 12:30=6 13:00=4 14:00=9 16:30=3 19:00=10 23:00=2',
'coffee':'05:00=0 08:00=6 10:00=2 12:15=5 12:45=2 13:15=2 15:00=7 17:00=3 20:00=5 23:00=0',
'food':'05:00=0 08:00=4 10:00=2 12:30=11 14:00=3 18:30=12 20:00=4 23:00=0',
'other':'05:00=1 08:00=5 10:00=3 12:30=8 14:00=2 18:40=6 22:00=1 23:00=1'}
def notices():
    out={k:[] for k in SCENARIOS}
    def ev(s,kind,id,pub,start,end,title,**payload):
        out[s].append(dict(event_id=s+'_'+str(len(out[s])+1),scenario_id=s,event_type=kind,target_id=id,
            published_at=pub,effective_at=start,until=end,title=title,payload=payload))
    n,p,d=SCENARIOS
    ev(n,'OPEN','CF02','06:00','06:00','22:00','候机区咖啡店开始营业')
    ev(n,'RUSH','SEC-A','09:55','10:00','10:15','安检 A 迎来早间客流高峰')
    ev(n,'CHECKIN_OPEN','FL001','10:00','10:00','12:50','MOCK123 开始办理值机')
    ev(n,'BOARDING','FL001','13:20','13:20','13:45','MOCK123 开始登机')
    ev(n,'CLOSE','FD02','21:20','21:30',None,'候机区餐厅结束营业',status='closed')
    ev(p,'SURGE','C01-C04','06:25','06:30','08:45','早高峰 · 值机岛 A 排队增加',extra_min=7)
    ev(p,'SURGE','B01-B03','11:45','11:50','13:25','托运大厅客流增加',extra_min=9)
    ev(p,'SURGE','SEC-A','12:10','12:15','13:35','安检 A 等候延长',extra_min=11)
    ev(p,'SURGE','CF02','12:30','12:35','14:10','咖啡店排队增加',extra_min=7)
    ev(p,'SURGE','SEC-B','17:00','17:05','19:00','晚高峰 · 安检 B 繁忙',extra_min=9)
    ev(d,'CAPACITY','SEC-A','12:10','12:15','13:15','安检 A 减少两个开放通道',status='limited',units=2,extra_min=8)
    ev(d,'ELEVATOR_OUTAGE','E1','12:45','12:50','14:00','东侧电梯停用 · 可改用西梯',status='closed',alternative='E2')
    ev(d,'GATE_CHANGE','FL001','13:03','13:03',None,'MOCK123 登机口 G01 → G04',old_gate='G01',new_gate='G04')
    ev(d,'SECURITY_CLOSED','SEC-B','15:00','15:10','15:45','安检 B 暂停 · 可改用安检 A',status='closed',alternative='SEC-A')
    ev(d,'CLOSE','CF02','17:45','17:50','18:30','候机区咖啡店临时停业',status='closed')
    return out

def expand(curve):
    points=[(minutes(t),int(v)) for t,v in (p.split('=') for p in curve.split())]
    return [round(va+(vb-va)*(m-a)/(b-a)) for m in range(300,1381,5) for (a,va),(b,vb) in zip(points,points[1:]) if a<=m<b or b==m==1380]
def frames(airport,events):
    curves={k:expand(c) for k,c in CURVES.items()}
    for sid in SCENARIOS:
        for i,m in enumerate(range(300,1381,5)):
            t=clock(m)
            for k,f in airport['facilities'].items():
                opened=f['open_at']<=t<f['close_at']
                status='open' if opened else 'closed'; units=f['units'];note='正常开放' if opened else '非营业时段'
                expected=real=None
                if f['has_queue']:
                    base=curves.get(k,curves.get(f['type'],curves['other']))[i]
                    if k in ('K01-K04','CF01'):base=round(base*.6)
                    if k=='C05-C08':base=round(base*.8)+1
                    factor=1.35 if sid=='PEAK_HOUR' else 1
                    expected=round(base*factor)
                    delta=round(1.6*math.sin(i*.33+sum(map(ord,k))))
                    if 600<=m<=610 or 745<=m<=780:delta=0
                    real=max(0,expected+delta)
                for e in events[sid]:
                    if k not in (e['target_id'],e['target_id']+'T') or t<e['effective_at'] or (e['until'] and t>=e['until']): continue
                    p=e['payload']; status=p.get('status',status);units=p.get('units',units);note=e['title']
                    if real is not None:
                        real+=p.get('extra_min',0)
                        if sid=='PEAK_HOUR':expected+=round(.8*p.get('extra_min',0))
                if status=='closed':units=0; real=expected=None
                queue=round(real*units/max(f['processing_min'],1)) if real else 0
                yield (sid,k,t,status,units,queue,expected,real,note)
