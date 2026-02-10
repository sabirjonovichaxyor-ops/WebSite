# ProblemHub - Project Structure

ProblemHub - Jamiyat muammolarini hal qilish platformasi

## Technology Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Edge Functions)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Build Tool**: Vite

## Project Structure

```
ProblemHub/
├── src/
│   ├── components/
│   │   ├── common/          # Umumiy komponentlar
│   │   │   ├── Navbar.tsx   # Navigatsiya paneli
│   │   │   └── Footer.tsx   # Footer
│   │   └── ui/              # UI komponentlar
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       └── textarea.tsx
│   │
│   ├── context/             # React Context providers
│   │   ├── AuthContext.tsx  # Autentifikatsiya konteksti
│   │   └── ThemeContext.tsx # Tema (light/dark) konteksti
│   │
│   ├── lib/                 # Kutubxonalar
│   │   └── supabase.ts      # Supabase client va type definitions
│   │
│   ├── pages/               # Sahifalar
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── issues/
│   │   │   ├── IssuesListPage.tsx
│   │   │   └── CreateIssuePage.tsx
│   │   ├── admin/
│   │   │   └── AdminDashboard.tsx
│   │   └── LandingPage.tsx
│   │
│   ├── router/              # Routing konfiguratsiyasi
│   │   └── AppRouter.tsx
│   │
│   ├── styles/              # CSS fayllar
│   │   └── App.css
│   │
│   ├── App.tsx              # Asosiy App komponenti
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
│
├── supabase/
│   └── functions/           # Edge Functions
│       └── export-issues/   # Muammolarni eksport qilish
│
└── public/                  # Static fayllar
```

## Database Schema

### Tables

1. **profiles**
   - Foydalanuvchi profil ma'lumotlari
   - Fields: id, full_name, phone, location, avatar_url, role, created_at, updated_at
   - Roles: user, moderator, admin

2. **issues**
   - Jamiyat muammolari
   - Fields: id, user_id, title, description, category, status, priority, location, votes_count, comments_count, views_count, created_at, updated_at, resolved_at
   - Categories: street_lighting, road, water, waste, public_transport, parks, safety, other
   - Statuses: new, in_progress, resolved, rejected
   - Priorities: low, medium, high, urgent

3. **issue_media**
   - Muammolarga biriktirgan rasm va videolar
   - Fields: id, issue_id, user_id, media_url, media_type, file_size, created_at

4. **comments**
   - Muammolarga izohlar
   - Fields: id, issue_id, user_id, content, created_at, updated_at

5. **votes**
   - Muammolarga ovozlar (qo'llab-quvvatlash)
   - Fields: id, issue_id, user_id, created_at
   - Unique constraint: (issue_id, user_id)

6. **notifications**
   - Foydalanuvchi bildirishnomalari
   - Fields: id, user_id, issue_id, type, title, message, is_read, created_at

## Key Features

### 1. Authentication
- Email/Password orqali ro'yxatdan o'tish va kirish
- Supabase Auth yordamida boshqariladi
- Automatic profile creation on signup
- Protected routes with authentication checks

### 2. Issue Management
- Muammolarni yaratish, ko'rish va filtrlash
- Real-time vote counting
- Comment system
- Category and status filtering

### 3. Admin Dashboard
- Statistika va monitoring
- Muammolarni boshqarish
- Foydalanuvchilarni ko'rish

### 4. Export Functionality
- Edge Function orqali CSV eksport
- Admin va moderatorlar uchun
- Barcha muammolar ma'lumotlarini eksport qilish

### 5. Theme Support
- Light va Dark mode
- LocalStorage orqali saqlash
- Smooth transitions

## Setup Instructions

### 1. Environment Variables

Create a `.env` file:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
```

## API Endpoints (Edge Functions)

### Export Issues
- **URL**: `{SUPABASE_URL}/functions/v1/export-issues`
- **Method**: GET
- **Auth**: Required (Admin/Moderator only)
- **Response**: CSV file

Example usage:
```typescript
const response = await fetch(
  `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/export-issues`,
  {
    headers: {
      'Authorization': `Bearer ${session.access_token}`,
    }
  }
);
```

## Security

### Row Level Security (RLS)
- Enabled on all tables
- Users can only modify their own data
- Admins have elevated permissions
- Public read access for issues
- Authenticated write access

### Policies
- Profile policies: users can view all, update own
- Issue policies: public read, authenticated create, owner update
- Admin policies: can update any issue
- Vote policies: one vote per user per issue
- Comment policies: authenticated users can comment

## Future Enhancements

### Phase 2 - Additional Features
- [ ] Issue detail page with full information
- [ ] User profile page with settings
- [ ] Image/video upload for issues
- [ ] Real-time notifications
- [ ] Advanced search and filters
- [ ] Analytics dashboard for admins
- [ ] Email notifications
- [ ] Mobile responsive improvements

### Phase 3 - Advanced Features
- [ ] Geographic map view of issues
- [ ] Issue resolution workflow
- [ ] User reputation system
- [ ] API rate limiting
- [ ] Multi-language support
- [ ] PWA support
- [ ] Push notifications

## Contributing

1. Create a new branch for your feature
2. Follow the existing code structure
3. Write clean, documented code
4. Test thoroughly before submitting
5. Update this documentation if needed

## License

MIT License - See LICENSE file for details
