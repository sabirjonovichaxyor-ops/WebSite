#!/bin/bash
# ProblemHub - Tez Ishga Tushirish Script'i

echo "=================================="
echo "  ProblemHub Setup Script"
echo "=================================="

# 1. Frontend setup
echo ""
echo "📦 Frontend dependencies o'rnatilmoqda..."
cd client
npm install

# Create env file
echo ""
echo "⚙️  .env.local faylini yaratilmoqda..."
cat > .env.local << 'EOF'
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# API URL
VITE_API_URL=http://localhost:3000
EOF

echo "✅ Frontend tayyor!"

# 2. Backend setup
echo ""
echo "📦 Backend dependencies o'rnatilmoqda..."
cd ../server
npm install

# Create env file
echo ""
echo "⚙️  .env faylini yaratilmoqda..."
cat > .env << 'EOF'
# Server Configuration
PORT=3000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
EOF

echo "✅ Backend tayyor!"

echo ""
echo "=================================="
echo "  ✅ Setup Muvaffaqiyatli Tugadi!"
echo "=================================="
echo ""
echo "📝 Qo'lgan Ishlar:"
echo "1. client/.env.local - VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY qo'shish"
echo "2. server/.env - SUPABASE_URL va SUPABASE_KEY qo'shish"
echo ""
echo "🚀 Ishga Tushirish:"
echo "Frontend:  cd client && npm run dev"
echo "Backend:   cd server && npm run dev"
echo ""
echo "📚 Setup Guide: ../SETUP_GUIDE.md"
echo "📊 Project Analysis: ../PROJECT_ANALYSIS.md"
