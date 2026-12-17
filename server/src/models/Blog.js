import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    readingTime: { type: String, required: true },
    author: { type: String, required: true },
    excerpt: { type: String, required: true },
    content: [{ type: String, required: true }],
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Blog', blogSchema);
