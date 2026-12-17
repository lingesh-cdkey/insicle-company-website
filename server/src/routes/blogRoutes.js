import { Router } from 'express';
import Blog from '../models/Blog.js';

const router = Router();

// GET /api/blogs
router.get('/', async (req, res, next) => {
  try {
    const query = { published: true };
    if (req.query.category && req.query.category !== 'All') {
      query.category = req.query.category;
    }

    const blogs = await Blog.find(query).sort({ date: -1 }).lean();
    return res.json({ blogs });
  } catch (err) {
    return next(err);
  }
});

// GET /api/blogs/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, published: true }).lean();
    if (!blog) {
      return res.status(404).json({ message: 'Blog article not found.' });
    }
    return res.json({ blog });
  } catch (err) {
    return next(err);
  }
});

export default router;
