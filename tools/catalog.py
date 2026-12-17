"""Business rules and explicitly authored path sequences, without a routing engine."""
def clock(m):return f'{m//60:02}:{m%60:02}'
def minutes(t):
    h,m=map(int,t.split(':'));return h*60+m

def traffic():
    rows=[
        ('FL001','MOCK123','云翼航空','东京','14:00','G01',True),
        ('FL002','YG205','云际航空','成都','07:40','G03',False),
        ('FL003','HC018','海辰航空','大阪','09:15','G04',True),
        ('FL004','YG810','云翼航空','广州','11:20','G01',False),
        ('FL005','SH531','星港航空','西安','12:15','G05',False),
        ('FL006','HC612','海辰航空','上海','14:10','G02',False),
        ('FL007','YG817','云际航空','深圳','14:20','G03',False),
        ('FL008','SH807','星港航空','曼谷','17:50','G04',True),
        ('FL009','YG916','云翼航空','北京','21:35','G05',False)]
    out={}
    for id,no,air,dest,at,gate,intl in rows:
        t=minutes(at)
        times={k:clock(max(300,t-d)) for k,d in [('checkin_open',240),('checkin_close',70 if intl else 45),
         ('bag_close',70 if intl else 40),('boarding_start',40),('boarding_close',15),('departure',0)]}
        out[id]=dict(flight_id=id,flight_number=no,airline=air,destination=dest,flight_type='international' if intl else 'domestic',
            checkin_counter_group='C01-C04' if air.startswith('云') else 'C05-C08',baggage_drop_group='B01-B03',
            security_required=True,immigration_required=intl,initial_gate=gate,deadlines=times)
    return out
def profiles():
    return {k:dict(profile_id=k,name=n,speed_mps=v,bags=b,carry_on=1,step_free=s,online_checkin=online,preference=desc,route_id=route)
        for k,n,v,b,s,online,desc,route in [
        ('P1','普通旅客',1.25,0,False,False,'随身行李 · 可使用楼梯','R03'),('P2','托运行李',1.1,1,False,True,'已线上值机 · 托运 1 件','R01'),
        ('P3','慢行旅客',.8,1,False,True,'慢走 · 咖啡休息','R02'),('P4','亲子出行',.95,1,True,True,'婴儿车 · 必须使用电梯','R07'),
        ('P5','无障碍旅客',.85,1,True,True,'轮椅 · 全程无台阶','R08')]}
def processes():
    domestic=['entry','checkin','bag_drop','security','activity','gate','boarding','aircraft']
    return dict(domestic=domestic,international=domestic[:4]+['immigration']+domestic[4:],
        conditions={'checkin':'not online_checkin','bag_drop':'bags > 0','activity':'optional','immigration':'international'},
        deadline_semantics={'checkin_open':'最早开始值机','checkin_close':'完成值机','bag_close':'完成托运','boarding_start':'最早检票','boarding_close':'完成检票','departure':'计划起飞'})
def routes():
    # Shared ordered fragments. Each named segment has explicit graph connectivity.
    west='M1 M2 H340 M340 M140 E2 E2T L140 L235 L340'
    east='M1 M3 H780 M780 M980 E1 E1T L980 L885 L780'
    esc='M1 M2 H340 M340 M450 ES1 ES1T L450'
    stairs='M1 M3 H780 M780 M670 ST1 ST1T L670'
    bag='L560 J560 QB01-B03 B01-B03 U560'
    westbag=west+' L450 '+bag
    eastbag=east+' L670 '+bag
    left='N450 U340 E3 E3T F340'
    right='N670 U780 E4 E4T F780'
    a='Q-A SEC-A AS-A S340'
    b='Q-B SEC-B AS-B S780'
    im='S560 Q-IM IM01 A560'
    coffee='A445 Q-CF CF02 X-CF A445'
    ci='J340 QC01-C04 C01-C04 U340'
    intlA=a+' '+im+' '+coffee+' A340 G340'
    intlB=b+' '+im+' '+coffee+' A340 G340'
    def full(ids,gate):
        k=gate;return (ids+f' W{k} {k} T{k} B{k} P{k}').split()
    routes=[]
    def add(name,seq,gate='G01',flight='FL001',start='11:55',profile='P2',rest=12):
        route_id=f'R{len(routes)+1:02}'
        routes.append(dict(route_id=route_id,name=name,flight_id=flight,start=start,profile_id=profile,rest_min=rest,
            nodes=full(seq,gate) if gate else seq.split(),gate=gate))
    add('地铁 · 托运 · 安检 A',westbag+' '+left+' '+intlA)
    add('地铁 · 托运 · 安检 B',westbag+' '+right+' '+intlB,profile='P3',start='11:50')
    add('扶梯 · 值机 · 安检 A',esc+' L340 '+ci+' E3 E3T F340 '+intlA,profile='P1',start='11:40')
    add('楼梯 · 值机 · 安检 B',stairs+' L560 L450 L340 '+ci+' N450 U560 ES2 ES2T F560 F780 '+intlB,profile='P1',start='11:40')
    add('下客 A · 托运 · G03','D1 EN1 L340 L450 '+bag+' '+left+' '+a+' A340 G340 G560','G03','FL007','12:28')
    add('下客 B · 自助值机 · G02','D2 EN3 L780 L670 L560 L450 K01-K04 PASS450 N450 U560 ES2 ES2T F560 F780 '+b+' A780 G780 G560 G340 G120','G02','FL006','12:20','P1')
    add('东梯 · 亲子无台阶',eastbag+' '+right+' '+intlB,profile='P4',start='11:55')
    add('西梯 · 全程无台阶',westbag+' '+right+' '+intlB,profile='P5',start='11:55')
    add('安检 · 出境 · 咖啡','F340 '+intlA,start='12:30',rest=15)
    add('远端廊桥 · G04','F780 '+b+' '+im+' '+coffee+' A560 G560 G780','G04','FL008','16:02')
    add('摆渡车登机 · G05','P1 EN2 L560 '+ 'J560 QB01-B03 B01-B03 U560 '+right+' '+b+' A780 G780 G1000','G05','FL005','10:25')
    add('早间安检对比 · G01','F340 '+a+' A340 G340','G01','FL004','10:00')
    return routes
