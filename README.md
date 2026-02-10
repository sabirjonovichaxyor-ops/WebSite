# 🚀 ProblemHub - Jamiyat Muammolari Platformasi

## 📌 Loyiha Haqida

**ProblemHub** - jamiyat muammolarini aniqlash, muhokama qilish va hal qilish uchun zamonaviy web platformasi. Foydalanuvchilar muammolarni birgalikda yechishga hamkorlik qilishlari mumkin.

### ✨ Asosiy Xususiyatlar

- 🔐 **Secure Authentication** - Email/Password based login
- 📝 **Issue Management** - Muammolarni create/read/update/delete
- 💬 **Comments** - Muammolar bo'yicha izoh qo'shish
- 👍 **Voting** - Muammonilarga ovoz berish
- 🎨 **Modern UI** - Responsive, Light/Dark mode
- 📱 **Mobile Friendly** - Barcha qurilmalarda ishlaydi
- 🌐 **Real-time** - Supabase bilan real-time updates

## 🛠️ Texnologiyalar

### Frontend

- **React 18** - Modern UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **React Router v7** - Client-side routing
- **Supabase JS** - Backend as a service

### Backend

- **Node.js + Express** - Web server
- **TypeScript** - Type safety
- **Supabase** - Database & Auth
- **CORS** - Cross-origin support

## 📋 Tez Boshlash

### 1️⃣ Prerequisites

- **Node.js 18+** o'rnatilgan
- **npm** yoki **yarn**
- **Supabase** akkaunt

### 2️⃣ Dependencies O'rnatish

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### 3️⃣ Environment Variables Qo'shish

#### Frontend (.env.local)

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_URL=http://localhost:3000
```

#### Backend (.env)

```env
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
NODE_ENV=development
```

### 4️⃣ Development Servers Ishga Tushirish

```bash
# Terminal 1 - Frontend
cd client
npm run dev
# http://localhost:5173

# Terminal 2 - Backend
cd server
npm run dev
# http://localhost:3000
```

## 📂 Proyekt Struktura

```
ProblemHub/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── pages/          # Page Components
│   │   ├── context/        # React Context
│   │   ├── router/         # Routing
│   │   └── lib/            # Utilities
│   └── package.json
│
├── server/                 # Express Backend
│   ├── src/
│   │   └── index.ts        # Main Server
│   └── package.json
│
├── SETUP_GUIDE.md          # Detailed Setup
└── PROJECT_ANALYSIS.md     # Project Analysis
```

## 🔗 API Endpoints

| Method | Endpoint          | Description         |
| ------ | ----------------- | ------------------- |
| GET    | `/health`         | Server health check |
| GET    | `/api/issues`     | Get all issues      |
| POST   | `/api/issues`     | Create new issue    |
| GET    | `/api/issues/:id` | Get specific issue  |
| PUT    | `/api/issues/:id` | Update issue        |
| DELETE | `/api/issues/:id` | Delete issue        |

## 🎯 Available Scripts

### Frontend

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm run typecheck   # Type checking
npm run lint        # Run ESLint
```

### Backend

```bash
npm run dev         # Start with watch mode
npm run build       # Compile TypeScript
npm run start       # Start server
npm run typecheck   # Type checking
npm run lint        # Run ESLint
```

## ✅ Tekshirish Natijasi

| Component      | Status | Details                           |
| -------------- | ------ | --------------------------------- |
| Frontend Build | ✅     | 342KB (gzipped), 1567 modules     |
| Backend Build  | ✅     | TypeScript compilation successful |
| Dependencies   | ✅     | 323 frontend + 266 backend        |
| TypeScript     | ✅     | Strict mode passed                |
| Environment    | ⚠️     | `.env.local` and `.env` needed    |

## 📚 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions
- **[PROJECT_ANALYSIS.md](./PROJECT_ANALYSIS.md)** - Complete project analysis
- **[Supabase Docs](https://supabase.com/docs)** - Database documentation
- **[React Docs](https://react.dev)** - React documentation
- **[TypeScript Docs](https://www.typescriptlang.org)** - TypeScript documentation

## 🚀 Deployment

### Frontend (Vercel)

```bash
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku)

```bash
npm run build
npm start
```

## 🐛 Xatolarni Hal Qilish

### Missing Environment Variables

```
Error: Missing Supabase environment variables
```

✅ **Solution:** `.env.local` va `.env` fayllarida credentials qo'shish

### Dependencies Issues

```bash
rm -r node_modules package-lock.json
npm install
```

### Port Already in Use

```bash
PORT=3001 npm run dev
```

## 🤝 Contributing

Pull requests qabul qilinadi! Katta o'zgarishlar uchun avvalo issue ochib, o'z fikirlaringizni baham ko'ring.

## 📄 License

MIT License - [LICENSE](./LICENSE) faylni ko'ring

## 📞 Contact

**Email:** info@problemhub.uz
**Phone:** +998 90 123 45 67
**Location:** Toshkent, O'zbekiston

## 🌟 Qo'shimcha Resurslar

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)

---

**ProblemHub** - Birgalikda yaxshi kelajak quramiz! 🎉

**Savollaringiz bo'lsa:** [GitHub Issues](https://github.com/problemhub/issues) ochib savollaringizni yozing
=======
# WebSite
Frontend Developer 
