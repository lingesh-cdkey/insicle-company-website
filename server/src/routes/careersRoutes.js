import fs from 'fs';
import { Router } from 'express';
import { body } from 'express-validator';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import { uploadResume } from '../middleware/upload.js';
import { handleValidation } from '../middleware/validate.js';
import { buildEmailHtml, sendNotificationEmail } from '../utils/mailer.js';

const router = Router();

// GET /api/jobs
router.get('/jobs', async (req, res, next) => {
  try {
    const query = { isActive: true };
    if (req.query.type && req.query.type !== 'All') {
      query.type = req.query.type;
    }
    if (req.query.department && req.query.department !== 'All') {
      query.department = req.query.department;
    }

    const jobs = await Job.find(query).sort({ createdAt: 1 }).lean();
    return res.json({ jobs });
  } catch (err) {
    return next(err);
  }
});

// POST /api/careers/apply
router.post(
  '/careers/apply',
  uploadResume.single('resume'),
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Full name is required.'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required.'),
    body('phone').trim().matches(/^[+\d\s()-]{7,20}$/).withMessage('Valid phone number is required.'),
    body('role').trim().notEmpty().withMessage('Role selection is required.'),
    body('message').optional().trim().isLength({ max: 2000 }).withMessage('Cover note is too long.'),
  ],
  (req, res, next) => {
    // Clean up uploaded file if text validation fails
    const cleanupOnFail = (status, bodyPayload) => {
      if (req.file?.path) {
        fs.unlink(req.file.path, () => {});
      }
      return res.status(status).json(bodyPayload);
    };

    if (!req.file) {
      return cleanupOnFail(400, { message: 'Resume PDF (<= 5MB) is required.' });
    }

    return handleValidation(
      req,
      {
        status: (code) => ({
          json: (payload) => {
            if (code >= 400 && req.file?.path) {
              fs.unlink(req.file.path, () => {});
            }
            return res.status(code).json(payload);
          },
        }),
      },
      next
    );
  },
  async (req, res, next) => {
    try {
      const { name, email, phone, role, message = '' } = req.body;
      const application = await Application.create({
        name,
        email,
        phone,
        role,
        message,
        resumeFileName: req.file.filename,
        resumeOriginalName: req.file.originalname,
        resumeSizeBytes: req.file.size,
      });

      await sendNotificationEmail({
        to: process.env.HR_EMAIL || process.env.CONTACT_EMAIL,
        subject: `[INSICLE Careers] ${role} — ${name}`,
        html: buildEmailHtml({
          title: 'New Career Application',
          subtitle: `Applicant for ${role}`,
          rows: [
            ['Applicant', name],
            ['Email', email],
            ['Phone', phone],
            ['Role', role],
            ['Resume', `${req.file.originalname} (${Math.round(req.file.size / 1024)} KB)`],
            ['Note', message || '—'],
          ],
        }),
        attachments: [
          {
            filename: req.file.originalname,
            path: req.file.path,
            contentType: 'application/pdf',
          },
        ],
      }).catch((err) => console.error('HR email notification warning:', err.message));

      return res.status(201).json({
        message: 'Application submitted successfully.',
        id: application._id,
      });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
