import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  description: { type: String, required: true, maxlength: 600 },
  level: { type: String, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], default: 'BEGINNER' },
  isPublished: { type: Boolean, default: false, index: true },
  estimatedHours: { type: Number, min: 1, default: 120 },
  milestone: { type: Number, min: 1, max: 9, default: undefined },
  milestoneTitle: { type: String, trim: true, maxlength: 120, default: undefined },
}, { timestamps: true });

export const Course = mongoose.model('Course', courseSchema);
