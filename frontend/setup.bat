@echo off
REM CipherSQLStudio - Frontend Setup Script for Windows

echo ========================================
echo   CipherSQLStudio Frontend Setup
echo ========================================
echo.

REM Check Node.js
echo [1/3] Checking Node.js installation...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js v16+ first.
    pause
    exit /b 1
)
node --version
echo [OK] Node.js found
echo.

REM Install dependencies
echo [2/3] Installing npm dependencies...
echo This may take a few minutes...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)
echo [OK] Dependencies installed
echo.

REM Setup environment file
echo [3/3] Setting up environment file...
if not exist .env (
    copy .env.example .env
    echo [OK] .env file created
    echo.
    echo Default API URL: http://localhost:5000/api
    echo Edit .env if your backend runs on a different URL
) else (
    echo [OK] .env file already exists
)
echo.

REM Final instructions
echo ========================================
echo   Frontend setup complete!
echo ========================================
echo.
echo Next steps:
echo    1. Ensure backend is running on http://localhost:5000
echo    2. Start frontend: npm start
echo    3. Frontend will open at http://localhost:3000
echo.
echo To start the app now, run: npm start
echo.
pause
