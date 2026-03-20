@echo off
echo ========================================
echo KLAUS Backend - Quick Setup
echo ========================================
echo.

echo [1/3] Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/3] Checking MongoDB connection...
echo Make sure MongoDB is running!
echo.

echo [3/3] Starting development server...
echo.
echo Server will start at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause
