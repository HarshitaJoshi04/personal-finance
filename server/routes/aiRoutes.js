import express from 'express';
import { getFinancialAdvice } from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/advice', getFinancialAdvice);

export default router;
