@echo off
title DSA PlayLab - Dev Server
cd /d "%~dp0"
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"

netstat -ano | findstr ":5173 " >nul 2>&1
if %errorlevel%==0 (
  echo DSA PlayLab is already running on http://localhost:5173/
  start http://localhost:5173/
  exit /b 0
)

echo Starting DSA PlayLab on http://localhost:5173/ ...
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:5173/"
call npm.cmd run dev
pause
