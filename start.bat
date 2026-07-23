@echo off
echo ========================================
echo    TaskMaster Pro - Starting Application
echo ========================================
echo.

echo Checking if MongoDB is running...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MongoDB is running ✓
) else (
    echo MongoDB is not running. Starting MongoDB...
    echo Please make sure MongoDB is installed and configured properly.
    echo You can download MongoDB from: https://www.mongodb.com/try/download/community
    echo.
)

echo.
echo Starting TaskMaster Pro...
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend API will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the application
echo.

npm run dev
