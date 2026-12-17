import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true, maxlength: 25 },
    role: { type: String, required: true, trim: true, maxlength: 150 },
    message: { type: String, trim: true, maxlength: 2000, default: '' },
    resumeFileName: { type: String, required: true },
    resumeOriginalName: { type: String, required: true },
    resumeSizeBytes: { type: Number, required: true },
    status: { type: String, enum: ['new', 'shortlisted', 'interviewing', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

export default mongoose.model('Application', applicationSchema);
