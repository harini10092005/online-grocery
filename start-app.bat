@echo off
REM Start the Online Grocery List App in Microsoft Edge

setlocal enabledelayedexpansion

echo.
echo ==================================
echo Starting Online Grocery List App
echo ==================================
echo.

REM Kill any existing Node processes
taskkill /F /IM node.exe >nul 2>&1

REM Start Backend Server
echo Starting backend server on port 5000...
cd /d e:\Downloads\Z\backend
start "GroceryHub Backend" cmd /k npm start

REM Wait for backend
timeout /t 4 /nobreak

REM Start Frontend Server
echo.
echo Starting frontend server on port 3000...
cd /d e:\Downloads\Z\frontend
start "GroceryHub Frontend" cmd /k npx react-scripts start

REM Wait for frontend to compile
echo.
echo Waiting for frontend to compile...
echo This may take up to 30 seconds...
timeout /t 30 /nobreak

REM Open in Microsoft Edge
echo.
echo Opening app in Microsoft Edge...
echo.
msedge http://localhost:3000

REM Show completion message
echo.
echo ==================================
echo Application is running!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ==================================
echo.
echo Note: Both server windows will remain open.
echo Close them to stop the app.
echo.
pause

