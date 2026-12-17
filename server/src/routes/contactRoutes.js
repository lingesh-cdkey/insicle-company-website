import { Router } from 'express';
import { body } from 'express-validator';
import Contact from '../models/Contact.js';
import { handleValidation } from '../middleware/validate.js';
import { buildEmailHtml, sendNotificationEmail } from '../utils/mailer.js';

const router = Router();

router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name must be 2–120 characters.'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required.'),
    body('phone').trim().matches(/^[+\d\s()-]{7,20}$/).withMessage('Valid phone number is required.'),
    body('service').trim().notEmpty().withMessage('Please select a service.'),
    body('message').trim().isLength({ min: 10, max: 3000 }).withMessage('Message must be at least 10 characters.'),
  ],
  handleValidation,
  async (req, res, next) => {
    try {
      // Honeypot silent drop
      if (req.body.website) {
        return res.status(200).json({ message: 'Thank you for contacting INSICLE.' });
      }

      const { name, email, phone, service, message } = req.body;
      const contact = await Contact.create({ name, email, phone, service, message });

      await sendNotificationEmail({
        to: process.env.CONTACT_EMAIL,
        subject: `[INSICLE Contact] ${service} — ${name}`,
        html: buildEmailHtml({
          title: 'New Contact Inquiry',
          subtitle: 'Submitted via INSICLE Website Contact Page',
          rows: [
            ['Name', name],
            ['Email', email],
            ['Phone', phone],
            ['Service', service],
            ['Message', message],
          ],
        }),
      }).catch((err) => console.error('Contact email notification warning:', err.message));

      return res.status(201).json({
        message: 'Inquiry saved successfully.',
        id: contact._id,
      });
    } catch (err) {
      return next(err);
    }
  }
);

export default router;
