@echo off
cd /d "%~dp0.."
powershell -ExecutionPolicy Bypass -File "%~dp0tram_codex.ps1"
pause
