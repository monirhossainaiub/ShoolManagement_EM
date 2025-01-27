import express from 'express';
import IncomeHeadController from '../controller/incomeHead.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(IncomeHeadController.getAll))
  .post(asyncHandler(IncomeHeadController.create));

router
  .route('/:id')
  .get(asyncHandler(IncomeHeadController.getById))
  .patch(asyncHandler(IncomeHeadController.update))
  .delete(asyncHandler(IncomeHeadController.deleteById));

export default router;
