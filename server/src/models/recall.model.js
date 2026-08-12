import mongoose from 'mongoose';

const codeRecallSchema = new mongoose.Schema({
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, unique: true, index: true },
  title: { type: String, required: true, trim: true },
  type: { type: String, enum: ['FILL_BLANK', 'MULTIPLE_CHOICE', 'CODE_SELECTION', 'CODE_ORDERING', 'IDENTIFY_CONCEPT'], required: true },
  question: { type: String, required: true, trim: true },
  code: { type: String, required: true },
  options: { type: [String], default: [] },
  correctAnswer: { type: mongoose.Schema.Types.Mixed, required: true, select: false },
  explanation: { type: String, required: true, trim: true },
  order: { type: Number, default: 1, min: 1 },
}, { timestamps: true, collection: 'practiceproblems' });

codeRecallSchema.index({ lessonId: 1, order: 1 });
export const CodeRecall = mongoose.model('CodeRecall', codeRecallSchema);
