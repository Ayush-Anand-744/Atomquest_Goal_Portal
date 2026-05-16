@echo off
title AtomQuest Goal Portal - Python Server
cd /d "%~dp0"
echo Starting with Python at http://localhost:5173
python -m http.server 5173
pause
