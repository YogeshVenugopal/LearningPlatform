import * as caseStudyService from '../services/casestudy.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const listCaseStudies = asyncHandler(async (_req, res) => res.json({ success: true, data: { caseStudies: await caseStudyService.listCaseStudies() } }));
export const getCaseStudy = asyncHandler(async (req, res) => res.json({ success: true, data: { caseStudy: await caseStudyService.getCaseStudyBySlug(req.params.slug) } }));
