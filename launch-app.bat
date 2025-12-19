@echo off
REM ========================================
REM Online Grocery List App - Quick Launcher
REM ========================================

setlocal enabledelayedexpansion

echo.
echo ========================================
echo    ONLINE GROCERY LIST APP
echo    Starting in Microsoft Edge...
echo ========================================
echo.

REM Kill any existing Node or Edge processes to start fresh
echo Cleaning up previous instances...
taskkill /F /IM node.exe >nul 2>&1
taskkill /F /IM msedge.exe >nul 2>&1
timeout /t 1 /nobreak >nul

REM Start Backend
echo.
echo [1/3] Starting Backend Server (Port 5000)...
cd /d e:\Downloads\Z\backend
start "GroceryHub Backend" cmd /k "title GroceryHub Backend Server && npm start"

REM Wait for backend to initialize
echo        Waiting for backend to initialize...
timeout /t 5 /nobreak >nul

REM Start Frontend
echo.
echo [2/3] Starting Frontend Server (Port 3000)...
cd /d e:\Downloads\Z\frontend
start "GroceryHub Frontend" cmd /k "title GroceryHub Frontend Server && npx react-scripts start"

REM Wait for frontend to compile
echo.
echo [3/3] Waiting for frontend to be ready...
echo        This may take 20-30 seconds on first run...
timeout /t 35 /nobreak >nul

REM Open in Edge
echo.
echo Opening app in Microsoft Edge...
start msedge http://localhost:3000

timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo    SUCCESS! App is running!
echo ========================================
echo.
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:3000
echo.
echo NOTE: Server windows will stay open.
echo       Close them to stop the app.
echo.
echo ========================================
echo.
pause
