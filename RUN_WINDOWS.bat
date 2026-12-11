@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 22.22.3+ or 24.15.0+ & pause & exit /b 1)
call npm install || (echo npm install failed & pause & exit /b 1)
call npm start
pause
