# Vite React Resume Builder

A starter project that combines a Vite React frontend with a Node/Express backend and MongoDB. Includes features:

- Resume builder UI with multiple sections
- Export to PDF using html2pdf.js
- User authentication (JWT + httpOnly cookie)
- Resume storage in MongoDB

## Quick start

1. Copy `.env.example` to `.env` and set values (see `server/.env.example`).
2. Install dependencies:

```bash
npm install
cd server
npm install
cd ..
```

3. Start development:

```bash
npm run dev:full
```

## Repository structure

- `server/` - Express backend
- `src/` - React frontend

## Deployment notes

- Provide `MONGODB_URI` in `server/.env` for production.
- Build frontend with `npm run build` and serve static files or deploy separately to Netlify/Vercel.

