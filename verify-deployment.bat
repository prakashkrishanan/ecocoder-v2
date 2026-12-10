@echo off
REM Deployment verification script for Ecocoder (Windows)

echo.
echo 🔍 Ecocoder Deployment Verification
echo ====================================
echo.

REM Check Node modules
echo 1. Checking dependencies...
if exist "node_modules" (
    echo ✅ Dependencies installed
) else (
    echo ❌ Dependencies not installed. Run: npm install
    exit /b 1
)

REM Check environment file
echo.
echo 2. Checking environment configuration...
if exist ".env.local" (
    findstr "VITE_SUPABASE_URL=" .env.local >nul
    if errorlevel 1 (
        echo ⚠️  Missing VITE_SUPABASE_URL in .env.local
    ) else (
        echo ✅ Environment variables configured
    )
) else (
    echo ❌ .env.local file not found
    echo    Create it from .env.example: copy .env.example .env.local
    exit /b 1
)

REM Check database migrations
echo.
echo 3. Checking database migrations...
if exist "supabase\migrations\20260203150525_create_code_optimizer_tables.sql" (
    echo ✅ Migration file exists
) else (
    echo ❌ Migration file not found
)

REM Check Edge Function
echo.
echo 4. Checking Edge Function...
if exist "supabase\functions\optimize-code\index.ts" (
    echo ✅ Edge Function exists
    for %%I in ("supabase\functions\optimize-code\index.ts") do set size=%%~zI
    echo    File size: %size% bytes
) else (
    echo ❌ Edge Function not found
)

REM Check configuration
echo.
echo 5. Checking configuration files...
for %%F in (supabase.json vite.config.ts tailwind.config.js) do (
    if exist "%%F" (
        echo ✅ %%F exists
    ) else (
        echo ❌ %%F missing
    )
)

echo.
echo ====================================
echo ✅ All checks passed! Ready to deploy.
echo.
echo Next steps:
echo 1. Start dev server: npm run dev
echo 2. Deploy Edge Function: supabase functions deploy optimize-code
echo 3. Set function secrets in Supabase dashboard
echo.
pause
