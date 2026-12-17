# INSICLE — IT & Digital Solutions Website

Full-stack MERN web application for **INSICLE** (Chennai, India) built with React (Vite), Tailwind CSS, Framer Motion, Node.js, Express, MongoDB, Nodemailer, and Multer.

## Project Structure

- `/client` — React + Vite frontend (`Sora` & `Inter`, strict Blue + White design tokens)
- `/server` — Express REST API, Mongoose models, PDF resume upload (`multer`), email notifications (`nodemailer`), JWT admin portal
- `.env.example` — Environment configuration template

## Local Setup

1. **Configure environment variables**
   Copy `.env.example` to `.env` in the root (and/or `server/.env` & `client/.env`):
   ```bash
   cp .env.example .env
   ```
   Fill in `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and SMTP credentials.

2. **Install & seed backend**
   ```bash
   cd server
   npm install
   npm run seed
   npm run dev
   ```
   The API starts on `http://localhost:5000` (health check at `/api/health`).

3. **Install & run frontend**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The Vite dev server runs on `http://localhost:5173` and proxies `/api` to `http://localhost:5000`.

## Editable Content

All brand copy, contact details, Chennai map coordinates (`13.0711396, 80.2183798`), working hours, products, services, testimonials, team members, jobs, and blogs can be edited in `client/src/data/siteConfig.js`.

## API Endpoints

- `GET /api/health` — API status
- `POST /api/contact` — Save inquiry & email notification
- `POST /api/demo` — Save demo request & email notification
- `GET /api/jobs` — List active job & internship openings
- `POST /api/careers/apply` — Submit application (`multipart/form-data` with PDF resume <= 5MB) & email HR
- `GET /api/blogs` — List published articles
- `GET /api/blogs/:slug` — Single article by slug
- `POST /api/admin/login` — Issue admin JWT
- `GET /api/admin/submissions` — View contacts, demo requests & applications (`Bearer <token>`)
- `GET /api/admin/resumes/:filename` — Download uploaded resume (`Bearer <token>`)

## Deployment

### Backend (`/server` -> Render)
1. Create a **Web Service** on Render pointing to the `/server` root directory.
2. Build command: `npm install`
3. Start command: `npm start`
4. Set environment variables: `PORT`, `NODE_ENV=production`, `CLIENT_URL=https://your-vercel-domain.vercel.app`, `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `HR_EMAIL`, `CONTACT_EMAIL`.

### Frontend (`/client` -> Vercel)
1. Import the repository into Vercel with Root Directory set to `client`.
2. Framework Preset: **Vite** (`npm run build`, output `dist`).
3. Add environment variable `VITE_API_URL=https://your-render-service.onrender.com/api`.
4. `client/vercel.json` handles React Router SPA rewrites automatically.
