"""One coordinate space for routing, the vector floor plan and all hit targets.
Draft dimensions use a 1120 x 620 grid. Persist all geometry in local metres.
"""
from math import dist

SCALE=.6
def xy(x,y): return [round(x*SCALE,3),round(y*SCALE,3)]
def build_map():
    floors=[dict(floor_id=k,name=n,description=d,width_m=672,height_m=372) for k,n,d in [
        ('B1','交通连接','机场快线 · 地铁出口'),('L1','出发大厅','下客区 · 值机 · 行李托运'),('L2','安检候机','安检 · 出境 · 登机口')]]
    zones=[]; nodes={}; edges=[]; facilities={}; connectors=[]; walls=[]; rooms=[]
    def zone(key,name,top,bottom,access='public'):
        zones.append(dict(zone_id=key,name=name,floor_id=floor,access=access,bounds_m=xy(0,top)+xy(1120,bottom)))
    def node(id,x,y,kind='junction',name=''):
        z=next(z for z in zones if z['floor_id']==floor and z['bounds_m'][1]<=y*SCALE<z['bounds_m'][3])
        assert id not in nodes,id
        nodes[id]=dict(node_id=id,floor_id=floor,x_m=xy(x,y)[0],y_m=xy(x,y)[1],zone_id=z['zone_id'],node_type=kind,name=name or id)
    def pt(id): return [nodes[id]['x_m'],nodes[id]['y_m']]
    def edge(a,b,*via,kind='corridor',one=False,guard=None,condition=None,connector=None):
        p=[pt(a)]+[xy(*v) for v in via]+[pt(b)]
        length=round(sum(map(dist,p,p[1:])),2) if not connector else 0
        edges.append(dict(edge_id=f'W{len(edges)+1:03}',from_node=a,to_node=b,polyline_m=p,distance_m=length,
            edge_type=kind,step_free=kind not in ('stairs','escalator'),direction='forward' if one else 'bidirectional',
            status='open',facility_id=guard,condition=condition,connector_id=connector))
    def line(ids,**kw):
        arr=ids.split()
        for a,b in zip(arr,arr[1:]): edge(a,b,**kw)
    def row(prefix,y,X):
        ids=[]
        for x in X:
            k=prefix+str(x); node(k,x,y);ids.append(k)
        line(' '.join(ids))
    def poi(key,name,kind,x,y,start='05:00',end='23:01',process=0,units=1,note='',rule='所有旅客',queued=False,
            entrance=None,queue=None,exit=None,width=104,height=48,service=None):
        if not service: node(key,x,y,kind,name)
        service=service or key
        assert key not in facilities
        facilities[key]=dict(facility_id=key,name=name,type=kind,floor_id=floor,zone_id=nodes[service]['zone_id'],
            entrance_node=entrance or service,queue_node=queue or (service if queued else None),service_node=service,
            exit_node=exit or service,open_at=start,close_at=end,units=units,has_queue=queued,step_free=kind not in ['stairs','escalator'],
            processing_min=process,eligibility=rule,description=note or name+'，请按区域标识使用。')
        rooms.append(dict(facility_id=key,floor_id=floor,center_m=xy(x,y),size_m=xy(width,height)))
    def wall(y,segments):
        walls.extend(dict(floor_id=floor,points_m=[xy(a,y),xy(b,y)]) for a,b in segments)
    floor='B1'
    zone('METRO_LINK','换层大厅',0,227);zone('METRO_HALL','交通连廊',227,415);zone('METRO','机场快线站台',415,621)
    row('M',180,[140,340,450,560,670,780,980])
    row('H',307,[140,340,560,780,980])
    poi('M1','机场地铁站','train',560,480,note='快线下车点。西侧 A 口靠近西梯，东侧 B 口靠近东梯。')
    for key,x,name in [('M2',340,'地铁出口 A'),('M3',780,'地铁出口 B')]:
        poi(key,name,'exit',x,380)
        edge('M1',key,(x,480));line(f'{key} H{x} M{x}')
    for key,x,kind,name in [('I1',140,'info','问询处'),('T1',980,'cart','行李推车'),('C1',560,'walk','航站楼连廊')]:
        poi(key,name,kind,x,243)
        line(f'H{x} {key} M{x}')
    wall(380,[(56,270),(410,710),(850,1064)])
    low=[('E2',140,'elevator','西侧电梯'),('ES1',450,'escalator','上行扶梯'),('ST1',670,'stairs','步行楼梯'),('E1',980,'elevator','东侧电梯')]
    high=[('E3',340,'elevator','西侧电梯'),('ES2',560,'escalator','上行扶梯'),('E4',780,'elevator','东侧电梯')]
    def port(data,y,pre,upper=False):
        for id,x,kind,name in data:
            key=id+'T' if upper else id
            poi(key,name,kind,x,y,rule='无台阶通行' if kind=='elevator' else '不适用于轮椅或婴儿车',note='跨层连接，详情见通道属性。',width=128)
            edge(pre+str(x),key,guard=id)
            if upper:
                ride={'elevator':.6,'escalator':.7,'stairs':1.2}[kind]
                connectors.append(dict(connector_id=id,from_node=id,to_node=key,type=kind,accessible=kind=='elevator',
                    nominal_wait_min=.4 if kind=='elevator' else 0,ride_time_min=ride))
                edge(id,key,kind=kind,one=kind=='escalator',guard=id,connector=id)
    port(low,100,'M')
    floor='L1'
    zone('UPLINK','安检换层厅',0,202);zone('CHECKIN','出发办理区',202,340)
    zone('PUBLIC','公共服务区',340,510);zone('CURB','航站楼入口',510,621)
    xs=[140,340,560,780,980]
    row('U',166,xs);row('J',312,xs);row('L',440,[140,235,340,450,560,670,780,885,980])
    port(high,96,'U');port(low,483,'L',True)
    for x in [340,560,780]: edge('J'+str(x),'L'+str(x))
    for x in [230,450,670,890]:
        node(f'PASS{x}',x,312); node(f'N{x}',x,166)
        edge(f'PASS{x}',f'N{x}')
    # Insert intermediate junctions in place of overlapping through edges.
    for pre,sub in [('U','N'),('J','PASS')]:
        for a,b,x in zip(xs,xs[1:],[230,450,670,890]):
            old=next(e for e in edges if e['from_node']==pre+str(a) and e['to_node']==pre+str(b))
            old.update(to_node=sub+str(x),polyline_m=[pt(pre+str(a)),pt(sub+str(x))],distance_m=(x-a)*SCALE)
            edge(sub+str(x),pre+str(b))
    for key,x,kind,name,n,p,rule,t in [
        ('AS01',140,'info','航司服务',2,3,'票务及人工协助','05:30'),
        ('C01-C04',340,'checkin','值机岛 A',4,4,'云翼航空 · 云际航空','05:00'),
        ('B01-B03',560,'bag','行李托运',3,4,'已值机且有普通托运行李','05:00'),
        ('C05-C08',780,'checkin','值机岛 B',4,5,'海辰航空 · 星港航空','05:30'),
        ('SB01',980,'bag','特殊行李',1,7,'超规或特殊行李','06:00')]:
        node('Q'+key,x,282,'queue',name+'排队区')
        poi(key,name,kind,x,227,t,'22:30',p,n,'请准备有效证件及机票信息。',rule,True,'Q'+key,'Q'+key,'U'+str(x),width=148,height=64)
        line(f'J{x} Q{key} {key} U{x}',kind='service',guard=key,one=True)
    for key,x,kind,name,p in [('WC01',125,'wc','卫生间',0),('CF01',235,'coffee','咖啡店',2),('K01-K04',450,'kiosk','自助值机',2),
            ('I2',670,'info','服务台',0),('FD01',885,'food','美食广场',5),('WC02',995,'family','家庭卫生间',0)]:
        poi(key,name,kind,x,373,'06:00' if p==5 else '05:00','22:00' if p==5 else '23:01',p,4 if p==2 else 1,queued=p>0)
        u={125:140,995:980}.get(x,x);edge('L'+str(u),key,(u,373)) if u!=x else edge('L'+str(x),key)
        if x in (450,670):edge(key,'PASS'+str(x))
    for k,x,kind,name in [('RS01',140,'seat','休息区'),('CH01',980,'charge','充电区'),('TC01',670,'cart','行李推车')]:
        poi(k,name,kind,x,96);edge(('N' if k=='TC01' else 'U')+str(x),k)
    for i,(x,id,name) in enumerate([(340,'D1','下客点 A'),(560,'P1','停车场'),(780,'D2','下客点 B')]):
        door='EN'+str(i+1);poi(door,'入口 '+'ABC'[i],'exit',x,535)
        poi(id,name,'park' if i==1 else 'car',x,593)
        line(f'{id} {door} L{x}')
    line('D1 P1 D2');wall(543,[(45,280),(400,500),(620,720),(840,1075)])
    floor='L2'
    zone('APRON','廊桥及机坪',0,107,'boarding');zone('GATES','登机候机区',107,213,'airside')
    zone('SHOP','候机商业区',213,306,'airside');zone('BORDER','出境检查区',306,360,'screened')
    zone('SCREENED','安检后通道',360,413,'screened');zone('SEC','安检排队区',413,483);zone('LOBBY','安检出发厅',483,621)
    row('F',510,[340,560,780]); port(high,565,'F',True)
    row('S',373,[340,560,780]);row('A',287,[120,230,340,445,560,675,780,890,1000])
    row('G',197,[120,340,560,780,1000])
    for s,x in [('A',340),('B',780)]:
        node('Q-'+s,x,465,'queue','安检 '+s+' 排队区');node('AS-'+s,x,396,'screening','检查区 '+s)
        poi('SEC-'+s,'安检口 '+s,'security',x,425,process=4,units=4,queued=True,entrance='Q-'+s,queue='Q-'+s,exit='AS-'+s,
            note='准备登机凭证和有效证件。等候时间与检查办理时间分别计入行程。',rule='所有出发旅客，已完成必要值机和托运',width=224,height=80)
        line(f'F{x} Q-{s} SEC-{s}',guard='SEC-'+s,one=True,kind='queue')
        edge('SEC-'+s,'AS-'+s,kind='security',one=True,guard='SEC-'+s,condition='security_required')
        edge('AS-'+s,'S'+str(x),one=True)
        edge('S'+str(x),'A'+str(x),one=True,kind='domestic_exit',condition='domestic_only')
    wall(410,[(48,233),(447,673),(887,1072)])
    wall(307,[(48,313),(367,500),(620,753),(807,1072)])
    node('Q-IM',560,359,'queue','出境排队区')
    poi('IM01','出境检查','passport',560,332,process=3,units=3,queued=True,entrance='Q-IM',queue='Q-IM',exit='A560',
        note='出示护照及登机凭证。',rule='国际出发旅客',width=180)
    line('S560 Q-IM IM01 A560',one=True,kind='immigration',guard='IM01',condition='international_only')
    for k,x,y,kind,name,parent in [('IM02',428,333,'passport','证件核验','S340'),('IM-DESK',692,333,'info','出境协助','S780'),
        ('ASST01',125,451,'access','无障碍协助','F340'),('I3',995,451,'info','问询处','F780'),
        ('RS02',125,338,'seat','安静休息区','S340'),('WA01',995,338,'water','饮水处','S780')]:
        poi(k,name,kind,x,y);edge(parent,k,(x,510 if parent[0]=='F' else 373))
    for key,x,kind,name,p in [('WC03',120,'wc','卫生间',0),('DF01',230,'shop','免税店',0),('CF02',445,'coffee','云朵咖啡',2),
        ('FD02',675,'food','餐厅',5),('CH02',890,'charge','充电区',0),('WC04',1000,'family','母婴室',0)]:
        if key=='CF02':
            node('Q-CF',422,274,'queue','咖啡排队');node('X-CF',467,274,'exit','取餐出口')
            poi(key,name,kind,x,241,'06:00','22:00',p,2,'购买后可在候机区休息。','安检后旅客',True,'Q-CF','Q-CF','X-CF',width=134)
            line('A445 Q-CF CF02 X-CF A445',one=True,kind='service',guard=key)
        else:
            poi(key,name,kind,x,241,'06:00' if p else '05:00','21:30' if p else '23:01',p,2,queued=p>0)
            edge('A'+str(x),key)
    for x in [340,560,780]:edge('A'+str(x),'G'+str(x))
    for i,x in enumerate([340,120,560,780,1000],1):
        k=f'G0{i}';bus=i==5
        node('W'+k,x,177,'waiting',k+' 候机区')
        node('T'+k,x,116,'boarding_check',k+' 检票')
        node('B'+k,x,90,'bus' if bus else 'bridge',k+(' 摆渡车站' if bus else ' 廊桥'))
        node('P'+k,x,59,'aircraft',k+' 已登机')
        poi(k,k,'gate',x,142,process=3,entrance='W'+k,exit='B'+k,rule='持本登机口有效登机凭证',note='摆渡车登机' if bus else '廊桥登机',width=126)
        edge('G'+str(x),'W'+k);line(f'W{k} {k} T{k} B{k}',kind='boarding',one=True,guard=k,condition='assigned_gate')
        edge('B'+k,'P'+k,kind='bus' if bus else 'bridge',one=True,guard=k)
    return dict(airport_id='YGA',name='云港国际机场',terminal='T1',timezone='Asia/Shanghai',synthetic=True,metres_per_unit=SCALE,
        floors=floors,zones=zones,rooms=rooms,walls=walls,nodes=nodes,edges=edges,connectors=connectors,facilities=facilities)

if __name__=='__main__':
    print({k:len(v) for k,v in build_map().items() if isinstance(v,(list,dict))})
