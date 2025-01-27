import express from 'express';
import ExpenseHeadController from '../controller/expenseHead.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(ExpenseHeadController.getAll))
  .post(asyncHandler(ExpenseHeadController.create));

router
  .route('/:id')
  .get(asyncHandler(ExpenseHeadController.getById))
  .patch(asyncHandler(ExpenseHeadController.update))
  .delete(asyncHandler(ExpenseHeadController.deleteById));

export default router;
