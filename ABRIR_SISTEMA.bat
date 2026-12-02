@echo off
cd /d "%~dp0"
echo Sistema DARSR en http://localhost:8765  (cierra esta ventana para apagarlo)
start "" http://localhost:8765/index.html
python -m http.server 8765
