import { Router } from 'express';
import { getDashboardSummary } from '../controllers/admin.controller.js';
const router = Router();
router.get('/dashboard', getDashboardSummary);
export default router;
