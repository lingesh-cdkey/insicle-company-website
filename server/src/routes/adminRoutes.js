import path from 'path';
import crypto from 'crypto';
import { Router } from 'express';
import { body } from 'express-validator';
import jwt from 'jsonwebtoken';
import Contact from '../models/Contact.js';
import DemoRequest from '../models/DemoRequest.js';
import Application from '../models/Application.js';
import { requireAdmin } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';
import { RESUMES_DIR } from '../middleware/upload.js';

const router = Router();

function safeCompare(a = '', b = '') {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// POST /api/admin/login
router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('Valid admin email required.'),
    body('password').notEmpty().withMessage('Password required.'),
  ],
  handleValidation,
  (req, res) => {
    const expectedEmail = process.env.ADMIN_EMAIL;
    const expectedPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;

    if (!expectedEmail || !expectedPassword || !jwtSecret) {
      return res.status(500).json({ message: 'Admin credentials or JWT_SECRET not configured.' });
    }

    const { email, password } = req.body;
    if (!safeCompare(email.toLowerCase(), expectedEmail.toLowerCase()) || !safeCompare(password, expectedPassword)) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ email: expectedEmail, role: 'admin' }, jwtSecret, { expiresIn: '8h' });
    return res.json({ token, expiresIn: '8h' });
  }
);

// GET /api/admin/submissions (Protected)
router.get('/submissions', requireAdmin, async (_req, res, next) => {
  try {
    const [contacts, demoRequests, applications] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).limit(100).lean(),
      DemoRequest.find().sort({ createdAt: -1 }).limit(100).lean(),
      Application.find().sort({ createdAt: -1 }).limit(100).lean(),
    ]);

    return res.json({ contacts, demoRequests, applications });
  } catch (err) {
    return next(err);
  }
});

// GET /api/admin/resumes/:filename (Protected download)
router.get('/resumes/:filename', requireAdmin, (req, res) => {
  const safeName = path.basename(req.params.filename);
  const filePath = path.join(RESUMES_DIR, safeName);
  return res.sendFile(filePath, (err) => {
    if (err && !res.headersSent) {
      res.status(404).json({ message: 'Resume file not found.' });
    }
  });
});

export default router;
