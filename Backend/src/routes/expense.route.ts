import express from 'express';
import ExpenseController from '../controller/expense.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(ExpenseController.getAll))
  .post(asyncHandler(ExpenseController.create));

router
  .route('/:id')
  .get(asyncHandler(ExpenseController.getById))
  .patch(asyncHandler(ExpenseController.update))
  .delete(asyncHandler(ExpenseController.deleteById));

export default router;
