import { Router } from 'express';
import * as caseStudy from '../controllers/casestudy.controller.js';

const router = Router();
router.get('/case-studies', caseStudy.listCaseStudies);
router.get('/case-studies/:slug', caseStudy.getCaseStudy);
export default router;
