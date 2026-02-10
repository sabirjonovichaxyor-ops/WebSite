# ProblemHub - Tez Ishga Tushirish Script'i (PowerShell)

Write-Host "=================================" -ForegroundColor Cyan
Write-Host "  ProblemHub Setup Script" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan

# 1. Frontend setup
Write-Host ""
Write-Host "📦 Frontend dependencies o'rnatilmoqda..." -ForegroundColor Yellow
Set-Location client
npm install

# Create env file
Write-Host ""
Write-Host "⚙️  .env.local faylini yaratilmoqda..." -ForegroundColor Yellow
@"
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# API URL
VITE_API_URL=http://localhost:3000
"@ | Out-File -FilePath .env.local -Encoding UTF8

Write-Host "✅ Frontend tayyor!" -ForegroundColor Green

# 2. Backend setup
Write-Host ""
Write-Host "📦 Backend dependencies o'rnatilmoqda..." -ForegroundColor Yellow
Set-Location ../server
npm install

# Create env file
Write-Host ""
Write-Host "⚙️  .env faylini yaratilmoqda..." -ForegroundColor Yellow
@"
# Server Configuration
PORT=3000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
"@ | Out-File -FilePath .env -Encoding UTF8

Write-Host "✅ Backend tayyor!" -ForegroundColor Green

Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "  ✅ Setup Muvaffaqiyatli Tugadi!" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Qo'lgan Ishlar:" -ForegroundColor Yellow
Write-Host "1. client/.env.local - VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY qo'shish"
Write-Host "2. server/.env - SUPABASE_URL va SUPABASE_KEY qo'shish"
Write-Host ""
Write-Host "🚀 Ishga Tushirish:" -ForegroundColor Green
Write-Host "Frontend:  cd client; npm run dev"
Write-Host "Backend:   cd server; npm run dev"
Write-Host ""
Write-Host "📚 Setup Guide: ../SETUP_GUIDE.md" -ForegroundColor Cyan
Write-Host "📊 Project Analysis: ../PROJECT_ANALYSIS.md" -ForegroundColor Cyan
