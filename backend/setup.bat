@echo off
REM CipherSQLStudio - Backend Setup Script for Windows
REM This script automates the backend setup process

echo ========================================
echo   CipherSQLStudio Backend Setup
echo ========================================
echo.

REM Check Node.js
echo [1/6] Checking Node.js installation...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js v16+ first.
    pause
    exit /b 1
)
node --version
echo [OK] Node.js found
echo.

REM Check PostgreSQL
echo [2/6] Checking PostgreSQL installation...
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] PostgreSQL not found in PATH.
    echo Please ensure PostgreSQL is installed.
    set /p continue="Continue anyway? (y/n): "
    if /i not "%continue%"=="y" exit /b 1
) else (
    psql --version
    echo [OK] PostgreSQL found
)
echo.

REM Install dependencies
echo [3/6] Installing npm dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)
echo [OK] Dependencies installed
echo.

REM Setup environment file
echo [4/6] Setting up environment file...
if not exist .env (
    copy .env.example .env
    echo [OK] .env file created from .env.example
    echo.
    echo [IMPORTANT] Edit .env file with your credentials:
    echo    - MongoDB URI
    echo    - PostgreSQL password
    echo    - LLM API key (OpenAI or Gemini)
    echo.
    pause
) else (
    echo [OK] .env file already exists
)
echo.

REM Create PostgreSQL database
echo [5/6] Setting up PostgreSQL database...
echo Creating database: ciphersqlstudio_sandbox
set /p pg_user="Enter PostgreSQL username (default: postgres): "
if "%pg_user%"=="" set pg_user=postgres

psql -U %pg_user% -c "CREATE DATABASE ciphersqlstudio_sandbox;" 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Database created successfully
) else (
    echo [WARNING] Database might already exist or creation failed
    echo You can continue if the database already exists
)
echo.

REM Seed data
echo [6/6] Seeding sample assignments...
set /p seed="Do you want to seed sample data? (y/n): "
if /i "%seed%"=="y" (
    call npm run seed
    if %ERRORLEVEL% EQU 0 (
        echo [OK] Sample data seeded successfully
    ) else (
        echo [ERROR] Failed to seed data. Check your MongoDB connection in .env
    )
)
echo.

REM Final instructions
echo ========================================
echo   Backend setup complete!
echo ========================================
echo.
echo Next steps:
echo    1. Verify .env file has correct credentials
echo    2. Start backend: npm run dev
echo    3. Backend will run on http://localhost:5000
echo.
echo To start the server now, run: npm run dev
echo.
pause
