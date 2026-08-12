import mongoose from 'mongoose';

const milestoneSchema = new mongoose.Schema({
  number: { type: Number, required: true, min: 1 },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  courseSlug: { type: String, required: true, trim: true },
}, { _id: false });

const tableSchema = new mongoose.Schema({
  title: { type: String, trim: true },
  headers: { type: [String], default: [] },
  rows: { type: [[String]], default: [] },
}, { _id: false });

const sectionSchema = new mongoose.Schema({
  key: { type: String, required: true, trim: true },
  title: { type: String, required: true, trim: true },
  body: { type: String, default: '' },
  bullets: { type: [String], default: [] },
  tables: { type: [tableSchema], default: [] },
}, { _id: false });

const caseStudySchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  title: { type: String, required: true, trim: true },
  badge: { type: String, default: 'Educational Case Study' },
  subtitle: { type: String, default: '' },
  intro: { type: String, default: '' },
  sections: { type: [sectionSchema], default: [] },
  milestones: { type: [milestoneSchema], default: [] },
}, { timestamps: true });

export const CaseStudy = mongoose.model('CaseStudy', caseStudySchema);
