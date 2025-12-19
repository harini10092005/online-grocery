# Online Grocery List App - Auto Start Script
# This script starts both backend and frontend servers and opens the app in Microsoft Edge

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Starting Online Grocery List App" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Kill any existing Node processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Start Backend Server in new window
Write-Host "Starting Backend Server..." -ForegroundColor Green
$backendPath = "e:\Downloads\Z\backend"
$backendCmd = "cd '$backendPath' && npm start"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCmd -WindowStyle Normal

# Wait for backend to start
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 4

# Start Frontend Server in new window
Write-Host "Starting Frontend Server..." -ForegroundColor Green
$frontendPath = "e:\Downloads\Z\frontend"
$frontendCmd = "cd '$frontendPath' && npx react-scripts start"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCmd -WindowStyle Normal

# Wait for frontend to compile and be ready
Write-Host "Waiting for frontend to be ready..." -ForegroundColor Yellow
Write-Host "This may take up to 30 seconds..." -ForegroundColor Yellow

# Check if frontend is ready by testing the connection
$maxAttempts = 30
$attempt = 0
$isReady = $false

while ($attempt -lt $maxAttempts -and -not $isReady) {
    $attempt++
    Write-Host "Checking... ($attempt/$maxAttempts)" -ForegroundColor Gray
    
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -TimeoutSec 2 -ErrorAction SilentlyContinue
        if ($response.StatusCode -eq 200) {
            $isReady = $true
            Write-Host "Frontend is ready!" -ForegroundColor Green
        }
    } catch {
        Start-Sleep -Seconds 1
    }
}

# Open in Microsoft Edge
Write-Host "Opening app in Microsoft Edge..." -ForegroundColor Green
Start-Process msedge "http://localhost:3000"

Start-Sleep -Seconds 2

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Application is running!" -ForegroundColor Green
Write-Host "Backend: http://localhost:5000" -ForegroundColor Green
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Note: Both server windows will remain open. Close them to stop the app." -ForegroundColor Yellow
