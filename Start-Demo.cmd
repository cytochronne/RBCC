@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  python -m venv .venv
  if errorlevel 1 goto failed
)
".venv\Scripts\python.exe" -c "import fastapi, uvicorn, httpx, pydantic, dotenv, rapidocr_onnxruntime, PIL; assert pydantic.VERSION.startswith('2.')" >nul 2>&1
if errorlevel 1 (
  ".venv\Scripts\python.exe" -m pip install -r requirements.txt
  if errorlevel 1 goto failed
)
".venv\Scripts\python.exe" -m backend %*
if errorlevel 1 goto failed
exit /b 0
:failed
echo Could not start RBCC. Check Python 3.11+ and the error above.
pause
exit /b 1
