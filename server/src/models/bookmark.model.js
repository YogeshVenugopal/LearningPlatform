import mongoose from 'mongoose';

const bookmarkSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
}, { timestamps: true });
bookmarkSchema.index({ userId: 1, lessonId: 1 }, { unique: true });
export const Bookmark = mongoose.model('Bookmark', bookmarkSchema);
