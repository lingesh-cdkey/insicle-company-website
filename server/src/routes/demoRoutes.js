import { Router } from 'express';
import { body } from 'express-validator';
import DemoRequest from '../models/DemoRequest.js';
import { handleValidation } from '../middleware/validate.js';
import { buildEmailHtml, sendNotificationEmail } from '../utils/mailer.js';

const router = Router();

router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Full name is required.'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required.'),
    body('phone').trim().matches(/^[+\d\s()-]{7,20}$/).withMessage('Valid phone number is required.'),
    body('service').trim().notEmpty().withMessage('Product or service selection is required.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      const { name, email, phone, service } = req.body;
      const demo = await DemoRequest.create({ name, email, phone, service });

      await sendNotificationEmail({
        to: process.env.CONTACT_EMAIL,
        subject: `[INSICLE Demo Request] ${service} — ${name}`,
        html: buildEmailHtml({
          title: 'New Demo Request',
          subtitle: 'Submitted via INSICLE Request a Demo Modal',
          rows: [
            ['Name', name],
            ['Email', email],
            ['Phone', phone],
            ['Solution', service],
          ],
        }),
      }).catch((err) => console.error('Demo email notification warning:', err.message));

      return res.status(201).json({
        message: 'Demo request submitted successfully.',
        id: demo._id,
      });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
