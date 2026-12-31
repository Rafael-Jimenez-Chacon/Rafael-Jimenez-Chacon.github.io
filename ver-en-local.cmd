@echo off
rem Abre la web en local: http://localhost:4173
cd /d "%~dp0"
node build.mjs
start "" http://localhost:4173
python -m http.server 4173 --directory docs --bind 127.0.0.1
