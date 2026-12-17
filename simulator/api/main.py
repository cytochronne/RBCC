"""Local API. From project root run python3 -m uvicorn api.main:app --port 8000."""
from fastapi import FastAPI,Request
from fastapi.responses import FileResponse,JSONResponse
from .state_provider import ROOT,catalog,airport,verify,snapshot,flight_at,wait_at
app=FastAPI(title='AeroSim · 虚拟机场',version='1.0',description='方案 B · 合成场景数据。时钟为当日当地时间 HH:MM。')
@app.exception_handler(KeyError)
async def missing(request:Request,e:KeyError):return JSONResponse({'detail':'Unknown ID '+str(e)},404)
@app.exception_handler(ValueError)
async def invalid(request:Request,e:ValueError):return JSONResponse({'detail':str(e)},422)
@app.get('/',include_in_schema=False)
def home():return FileResponse(ROOT/'AirportSim.html')
@app.get('/airport/map')
def layout():return airport
@app.get('/airport/floors')
def floors():return airport['floors']
@app.get('/airport/facilities')
def facilities(floor_id:str=''):
    if floor_id and floor_id not in [x['floor_id'] for x in airport['floors']]:raise KeyError(floor_id)
    return [x for x in airport['facilities'].values() if not floor_id or x['floor_id']==floor_id]
@app.get('/airport/state')
def state(time:str,scenario_id:str='NORMAL_DAY'):return snapshot(scenario_id,time)
@app.get('/airport/wait')
def wait(facility_id:str,time:str,scenario_id:str='NORMAL_DAY',mode:str='forecast'):return wait_at(facility_id,scenario_id,time,mode)
@app.get('/flights')
def flights(time:str='12:40',scenario_id:str='NORMAL_DAY'):return snapshot(scenario_id,time)['flights']
@app.get('/flights/{flight_id}')
def flight(flight_id:str,time:str='12:40',scenario_id:str='NORMAL_DAY'):return flight_at(flight_id,scenario_id,time)
@app.get('/scenarios')
def scenarios():return {k:dict(name=v,start=catalog['start'],end=catalog['end'],step_min=catalog['step_min']) for k,v in catalog['scenarios'].items()}
@app.get('/scenarios/{id}/events')
def events(id:str,as_of:str='23:00'):
    """Director view by default. Supply as_of to hide unpublished notices."""
    verify(id,as_of)
    return [e for e in catalog['events'][id] if e['published_at']<=as_of]
@app.get('/routes/presets')
def presets():return catalog['routes']
@app.get('/profiles')
def profiles():return catalog['profiles']
@app.get('/processes')
def processes():return catalog['processes']
