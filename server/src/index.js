import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import { connectDB } from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';
import demoRoutes from './routes/demoRoutes.js';
import careersRoutes from './routes/careersRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import Job from './models/Job.js';
import Blog from './models/Blog.js';
import { seedDatabase } from './seed/seedData.js';

dotenv.config({ path: '../.env' });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security headers & CORS
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map((s) => s.trim()) : '*',
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

// Global rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests. Please try again shortly.' },
});

const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Submission limit reached. Please wait a few minutes.' },
});

app.use('/api', apiLimiter);

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'insicle-api', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/contact', submitLimiter, contactRoutes);
app.use('/api/demo', submitLimiter, demoRoutes);
app.use('/api/careers/apply', submitLimiter);
app.use('/api', careersRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/admin', adminRoutes);

// 404 for unknown API paths
app.use('/api/*', (_req, res) => {
  res.status(404).json({ message: 'API endpoint not found.' });
});

// Centralized Error Handler (including Multer file size / type errors)
app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    const msg =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'Resume PDF must be 5MB or smaller.'
        : err.message;
    return res.status(400).json({ message: msg });
  }
  if (err?.message === 'Only PDF resume files are allowed.') {
    return res.status(400).json({ message: err.message });
  }
  console.error('Server Error:', err);
  return res.status(500).json({ message: 'Internal server error.' });
});

async function start() {
  await connectDB();

  // Auto-seed jobs & blogs on first boot if collections are empty
  const [jobCount, blogCount] = await Promise.all([Job.countDocuments(), Blog.countDocuments()]);
  if (jobCount === 0 || blogCount === 0) {
    await seedDatabase();
  }

  app.listen(PORT, () => {
    console.log(`INSICLE API listening on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
