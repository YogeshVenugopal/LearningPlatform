import mongoose from 'mongoose';

const sectionSchema = new mongoose.Schema({ heading: String, body: String }, { _id: false });
const codeSchema = new mongoose.Schema({ language: String, starter: String }, { _id: false });
const hospitalExampleSchema = new mongoose.Schema({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  code: { type: codeSchema, default: undefined },
  explanation: { type: String, default: '' },
}, { _id: false });
const mistakeSchema = new mongoose.Schema({ mistake: String, fix: String }, { _id: false });
const challengeSchema = new mongoose.Schema({ title: String, description: String, starter: String }, { _id: false });
const contentSchema = new mongoose.Schema({
  introduction: { type: String, required: true },
  whyItMatters: { type: String, required: true },
  objectives: { type: [String], default: [] },
  sections: { type: [sectionSchema], default: [] },
  keyPoints: { type: [String], default: [] },
  realWorldUse: { type: String, default: '' },
  hospitalExample: { type: hospitalExampleSchema, default: undefined },
  commonMistakes: { type: [mistakeSchema], default: [] },
  bestPractices: { type: [String], default: [] },
  challenge: { type: challengeSchema, default: undefined },
  summary: { type: String, default: '' },
}, { _id: false });

const lessonSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
  moduleId: { type: mongoose.Schema.Types.ObjectId, ref: 'CourseModule', required: true, index: true },
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, trim: true, index: true },
  type: { type: String, enum: ['THEORY', 'CODE_EXAMPLE', 'PRACTICE', 'QUIZ', 'PROJECT'], required: true },
  difficulty: { type: String, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], default: 'BEGINNER' },
  order: { type: Number, required: true, min: 1 },
  estimatedMinutes: { type: Number, default: 15, min: 1 },
  content: { type: contentSchema, required: true },
  code: { type: codeSchema, default: undefined },
  isPublished: { type: Boolean, default: false, index: true },
}, { timestamps: true });

lessonSchema.index({ moduleId: 1, order: 1 }, { unique: true });
lessonSchema.index({ moduleId: 1, slug: 1 }, { unique: true });
lessonSchema.index({ title: 'text', 'content.introduction': 'text', 'content.keyPoints': 'text' });
export const Lesson = mongoose.model('Lesson', lessonSchema);
