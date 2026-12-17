@echo off
setlocal EnableExtensions DisableDelayedExpansion
set "DEST=D:\HW\RBCC"
for %%I in ("%~dp0..") do set "SOURCE=%%~fI"
if not exist "%SOURCE%\.git\HEAD" goto :source_error
if not exist "D:\" goto :drive_error
git.exe --version >nul 2>&1
if errorlevel 1 goto :git_error
if not exist "D:\HW\" mkdir "D:\HW"
if not exist "D:\HW\" goto :drive_error
if exist "%DEST%\" (
  for /f "delims=" %%i in ('dir /a /b "%DEST%" 2^>nul') do goto :occupied
)
echo Creating the local Git repository in %DEST% ...
git.exe clone --no-local --branch main -- "%SOURCE%" "%DEST%"
if errorlevel 1 goto :clone_error
git.exe -C "%DEST%" remote remove origin
if errorlevel 1 goto :verify_error
git.exe -C "%DEST%" fsck --full
if errorlevel 1 goto :verify_error
git.exe -C "%DEST%" status --short --branch
if errorlevel 1 goto :verify_error
echo Ready. Open %DEST% in your editor.
echo For the demo, open %DEST%\simulator\AirportSim.html
pause
exit /b 0

:occupied
echo %DEST% is not empty. Stopped without changing it.
goto :stop
:source_error
echo Run scripts\Install-RBCC.cmd from a complete RBCC copy including .git.
goto :stop
:drive_error
echo Cannot access D:\HW. Check that D: is available and writable.
goto :stop
:git_error
echo Git is unavailable. Install Git for Windows, or copy the entire RBCC
echo folder including .git into D:\HW if the target does not exist.
goto :stop
:clone_error
echo Could not clone the project. Check the Git message above.
goto :stop
:verify_error
echo The clone was created but setup did not finish. Check the Git message above.
:stop
pause
exit /b 1
