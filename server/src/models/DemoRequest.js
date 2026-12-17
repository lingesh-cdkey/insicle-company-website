import mongoose from 'mongoose';

const demoRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true, maxlength: 25 },
    service: { type: String, required: true, trim: true, maxlength: 120 },
    status: { type: String, enum: ['pending', 'scheduled', 'completed'], default: 'pending' },
  },
  { timestamps: true }
);

export default mongoose.model('DemoRequest', demoRequestSchema);
