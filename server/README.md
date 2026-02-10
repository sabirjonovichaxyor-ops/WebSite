# ProblemHub Backend Server

Node.js/Express backend for ProblemHub application with Supabase integration.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

3. Update `.env` with your Supabase credentials

## Development

Start the development server:

```bash
npm run dev
```

Server will run on `http://localhost:3000`

## Building

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## API Endpoints

### Issues

- `GET /api/issues` - Get all issues
- `POST /api/issues` - Create new issue
- `GET /api/issues/:id` - Get specific issue
- `PUT /api/issues/:id` - Update issue
- `DELETE /api/issues/:id` - Delete issue

## Health Check

- `GET /health` - Server health status
