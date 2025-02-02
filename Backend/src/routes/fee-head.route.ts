import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import FeeHeadController from '../controller/feeHead.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(FeeHeadController.getAll))
  .post(asyncHandler(FeeHeadController.create));
 
router
  .route('/:id')
  .get(asyncHandler(FeeHeadController.getById))
  .patch(asyncHandler(FeeHeadController.update))
  .delete(asyncHandler(FeeHeadController.deleteById));

export default router;
