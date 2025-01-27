import express from 'express';
import ShiftController from '../controller/shift.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(ShiftController.getAll))
  .post(asyncHandler(ShiftController.create));

router
  .route('/:id')
  .get(asyncHandler(ShiftController.getById))
  .patch(asyncHandler(ShiftController.update))
  .delete(asyncHandler(ShiftController.deleteById));

export default router;
