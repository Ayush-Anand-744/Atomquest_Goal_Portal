@echo off
title AtomQuest Goal Portal
cd /d "%~dp0"
echo Starting AtomQuest Goal Portal...
echo.
echo If Node.js is installed, this will open at http://localhost:5173
echo If not, you can directly double-click index.html.
echo.
node server.js
pause
