# ProblemHub - Loyiha Tavsifi va Setup Ko'rsatmasi

## Proyekt Tuzilishi

```
ProblemHub/
├── client/                    # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Page components
│   │   ├── context/           # React Context (Auth, Theme)
│   │   ├── router/            # Routing configuration
│   │   ├── lib/               # Utilities (Supabase)
│   │   ├── styles/            # Global styles
│   │   └── App.tsx            # Root component
│   └── package.json
│
└── server/                    # Node.js/Express Backend
    ├── src/
    │   └── index.ts           # Main server file
    └── package.json
```

## Texnologiyalar

### Frontend

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router v7** - Client routing
- **Supabase JS** - Database & Auth
- **Lucide React** - Icons

### Backend

- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Supabase** - Database & Auth
- **CORS** - Cross-origin support

## Setup Ko'rsatmasi

### 1. Supabase Setup

1. [supabase.com](https://supabase.com) da akkaunt yarating
2. Yangi proyekt yarating
3. Environment variables ni oling:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### 2. Frontend Setup

```bash
cd client

# Dependencies o'rnatish
npm install

# .env.local faylini tahrirlash
# VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY ni qo'shish

# Dev server ishga tushirish
npm run dev

# Build qilish
npm run build

# Type checking
npm run typecheck
```

**Dev server:** http://localhost:5173

### 3. Backend Setup

```bash
cd server

# Dependencies o'rnatish
npm install

# .env faylini tahrirlash
# SUPABASE_URL va SUPABASE_KEY ni qo'shish

# Dev server ishga tushirish (watch mode)
npm run dev

# Production build
npm run build

# Production server
npm start

# Type checking
npm run typecheck
```

**Server:** http://localhost:3000

## Environment Variables

### Client (.env.local)

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_URL=http://localhost:3000
```

### Server (.env)

```env
PORT=3000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-role-key
NODE_ENV=development
```

## API Endpoints

### Issues

- `GET /api/issues` - Barcha muammolarni olish
- `POST /api/issues` - Yangi muammo yaratish
- `GET /api/issues/:id` - Specific muammoni olish
- `PUT /api/issues/:id` - Muammoni o'zgartirish
- `DELETE /api/issues/:id` - Muammoni o'chirish

### Health Check

- `GET /health` - Server status

## Features

✅ **Authentication**

- Email/Password based auth
- Supabase integration
- Session management

✅ **Issues Management**

- Create/Read/Update/Delete issues
- Filter by status & category
- Vote system
- Comments

✅ **User Profiles**

- User roles (user, moderator, admin)
- Profile information

✅ **Theme Support**

- Light/Dark mode
- Persistent theme

✅ **Responsive Design**

- Mobile-first approach
- Tailwind CSS

## Database Schema

### Tables

**profiles**

- id (UUID)
- full_name (text)
- phone (text)
- location (text)
- avatar_url (text)
- role (enum: user, moderator, admin)
- created_at (timestamp)
- updated_at (timestamp)

**issues**

- id (UUID)
- user_id (UUID)
- title (text)
- description (text)
- category (enum)
- status (enum: new, in_progress, resolved, rejected)
- priority (enum: low, medium, high, urgent)
- location (text)
- votes_count (integer)
- comments_count (integer)
- created_at (timestamp)

**comments**

- id (UUID)
- issue_id (UUID)
- user_id (UUID)
- content (text)
- created_at (timestamp)

**votes**

- id (UUID)
- issue_id (UUID)
- user_id (UUID)
- created_at (timestamp)

## Scripts

### Frontend

```bash
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build
npm run typecheck  # Type checking
npm run lint       # ESLint
```

### Backend

```bash
npm run dev        # Development server (watch mode)
npm run build      # Production build
npm run start      # Production server
npm run typecheck  # Type checking
npm run lint       # ESLint
```

## Xatolarni Hal Qilish

### Missing Supabase Keys

```
Error: Missing Supabase environment variables
```

**Solution:** `.env.local` va `.env` fayllarida Supabase credentials ni qo'shing

### Port Already in Use

```bash
# Boshqa portda ishga tushirish
PORT=3001 npm run dev
```

### Build Errors

```bash
# Cleaning and reinstalling
rm -r node_modules package-lock.json
npm install
npm run build
```

## Deployment

### Frontend (Vercel/Netlify)

```bash
# .env.local variables Vercel/Netlify da qo'shish
npm run build
# dist/ папкасини deploy qilish
```

### Backend (Heroku/Railway)

```bash
# Environment variables qo'shish
npm run build
npm start
```

## Qo'shimcha Ma'lumot

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase Documentation](https://supabase.com/docs)
- [Express Documentation](https://expressjs.com)

## Muammoni Xabar Qilish

Agar biron muammo bo'lsa:

1. GitHub issues ochish
2. Detailed error message va steps bilan xabar qilish
