import { CaseStudy } from '../models/casestudy.model.js';
import { notFound } from '../utils/api-error.js';

export async function listCaseStudies() {
  return CaseStudy.find().select('slug title badge subtitle intro milestones').sort({ createdAt: 1 }).lean();
}

export async function getCaseStudyBySlug(slug) {
  const caseStudy = await CaseStudy.findOne({ slug }).lean();
  if (!caseStudy) throw notFound('Case study');
  return caseStudy;
}
