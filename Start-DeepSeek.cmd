@echo off
setlocal
cd /d "%~dp0"
call "%~dp0Start-Demo.cmd" --require-deepseek --port 8767
