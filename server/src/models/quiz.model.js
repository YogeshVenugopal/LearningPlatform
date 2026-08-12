import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  prompt: { type: String, required: true },
  type: { type: String, enum: ['MCQ', 'MULTI_SELECT', 'CODE_OUTPUT', 'TRUE_FALSE'], default: 'MCQ' },
  options: { type: [String], required: true },
  correctAnswers: { type: [Number], required: true, select: false },
  explanation: { type: String, required: true, select: false },
}, { _id: true });

const quizSchema = new mongoose.Schema({
  lessonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, unique: true, index: true },
  title: { type: String, required: true },
  questions: { type: [questionSchema], validate: (items) => items.length > 0 },
  passingScore: { type: Number, default: 70, min: 0, max: 100 },
}, { timestamps: true });
export const Quiz = mongoose.model('Quiz', quizSchema);
