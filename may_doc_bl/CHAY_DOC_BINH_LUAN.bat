@echo off
chcp 65001 >nul
title May doc binh luan live TikTok - Xuong Video Affiliate
cd /d "%~dp0"
if not exist "venv\Scripts\python.exe" (
  echo Lan dau: dang cai dat thu vien doc binh luan, cho 1-2 phut...
  python -m venv venv || (echo Chua co Python. Cai Python tu python.org, tich "Add python.exe to PATH" roi chay lai. & pause & exit /b)
  venv\Scripts\python -m pip install -q --disable-pip-version-check TikTokLive==7.0.1 websockets
)
echo.
set /p KENH=Ten kenh TikTok cua anh (phan sau @, go "--thu" de chay thu):
echo.
venv\Scripts\python doc_binh_luan.py %KENH%
pause
