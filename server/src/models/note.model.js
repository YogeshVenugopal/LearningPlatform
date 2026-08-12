import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
  body: { type: String, required: true, trim: true, maxlength: 5000 },
}, { timestamps: true });
noteSchema.index({ userId: 1, lessonId: 1 });
export const Note = mongoose.model('Note', noteSchema);
