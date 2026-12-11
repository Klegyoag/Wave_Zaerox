@echo off
cd /d "%~dp0"
call npm install || (echo npm install failed & pause & exit /b 1)
call npm run build
pause
