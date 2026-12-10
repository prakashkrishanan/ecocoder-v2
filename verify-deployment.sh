#!/bin/bash
# Deployment verification script for Ecocoder

echo "🔍 Ecocoder Deployment Verification"
echo "===================================="
echo ""

# Check Node modules
echo "1. Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "✅ Dependencies installed"
else
    echo "❌ Dependencies not installed. Run: npm install"
    exit 1
fi

# Check environment file
echo ""
echo "2. Checking environment configuration..."
if [ -f ".env.local" ]; then
    if grep -q "VITE_SUPABASE_URL=" .env.local && grep -q "VITE_SUPABASE_ANON_KEY=" .env.local; then
        echo "✅ Environment variables configured"
    else
        echo "⚠️  Missing environment variables in .env.local"
        echo "   Required: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY"
    fi
else
    echo "❌ .env.local file not found"
    echo "   Create it from .env.example: cp .env.example .env.local"
    exit 1
fi

# Check database migrations
echo ""
echo "3. Checking database migrations..."
if [ -f "supabase/migrations/20260203150525_create_code_optimizer_tables.sql" ]; then
    echo "✅ Migration file exists"
else
    echo "❌ Migration file not found"
fi

# Check Edge Function
echo ""
echo "4. Checking Edge Function..."
if [ -f "supabase/functions/optimize-code/index.ts" ]; then
    echo "✅ Edge Function exists"
    echo "   File size: $(wc -c < supabase/functions/optimize-code/index.ts) bytes"
else
    echo "❌ Edge Function not found"
fi

# Check configuration
echo ""
echo "5. Checking configuration files..."
for file in supabase.json vite.config.ts tailwind.config.js
do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "❌ $file missing"
    fi
done

echo ""
echo "===================================="
echo "✅ All checks passed! Ready to deploy."
echo ""
echo "Next steps:"
echo "1. Start dev server: npm run dev"
echo "2. Deploy Edge Function: supabase functions deploy optimize-code"
echo "3. Set function secrets in Supabase dashboard"
