import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  order: { type: Number, required: true, min: 1 },
  isPublished: { type: Boolean, default: false },
}, { timestamps: true });

moduleSchema.index({ courseId: 1, order: 1 }, { unique: true });
moduleSchema.index({ courseId: 1, slug: 1 }, { unique: true });
export const CourseModule = mongoose.model('CourseModule', moduleSchema);
