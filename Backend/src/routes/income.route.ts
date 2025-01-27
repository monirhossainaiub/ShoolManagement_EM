import express from 'express';
import IncomeController from '../controller/income.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(IncomeController.getAll))
  .post(asyncHandler(IncomeController.create));

router
  .route('/:id')
  .get(asyncHandler(IncomeController.getById))
  .patch(asyncHandler(IncomeController.update))
  .delete(asyncHandler(IncomeController.deleteById));

export default router;
