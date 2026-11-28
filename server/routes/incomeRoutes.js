import express from 'express';
import {
  getIncomes,
  addIncome,
  updateIncome,
  deleteIncome,
} from '../controllers/incomeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Apply auth protection middleware to all endpoints in this file
router.use(protect);

router.route('/')
  .get(getIncomes)
  .post(addIncome);

router.route('/:id')
  .put(updateIncome)
  .delete(deleteIncome);

export default router;
