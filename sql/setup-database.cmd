@echo off
setlocal enabledelayedexpansion

REM MySQL installation path
set MYSQL_BIN=C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe

REM Check if MySQL exists
if not exist "!MYSQL_BIN!" (
    echo MySQL not found at: !MYSQL_BIN!
    echo Please check your MySQL installation path
    pause
    exit /b 1
)

echo Creating FreshFruit Database...
echo.

REM Get the script directory
cd /d "%~dp0"

REM Create database and tables
echo [1/2] Creating tables...
"!MYSQL_BIN!" -u root < "01-create-tables.sql"
if errorlevel 1 (
    echo Error creating tables
    pause
    exit /b 1
)

REM Insert sample data
echo [2/2] Inserting sample data...
"!MYSQL_BIN!" -u root < "02-insert-sample-data.sql"
if errorlevel 1 (
    echo Error inserting data
    pause
    exit /b 1
)

echo.
echo ============================================
echo FreshFruit database setup completed!
echo ============================================
echo.
echo Database: freshfruit
echo Tables created: 10
echo Sample records inserted
echo.
echo Next steps:
echo 1. Update .env.local with database credentials
echo 2. Install Prisma: npm install @prisma/client prisma
echo 3. Run: npx prisma db push
echo.
pause
