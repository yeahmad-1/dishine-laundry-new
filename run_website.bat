@echo off
title Dishine Laundry - Localhost Runner
echo ==========================================
echo    DISHINE LAUNDRY - LOCALHOST RUNNER
echo ==========================================
echo.

:: Check if node_modules exists, install if missing
if not exist node_modules (
    echo [INFO] First time setup: Installing dependencies...
    call npm install
)

echo.
echo [SUCCESS] Starting server...
echo [INFO] Once ready, open http://localhost:5173/ in your browser.
echo.

:: Run the development server
call npm run dev

pause
