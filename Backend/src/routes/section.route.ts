import express from 'express';
import SectionController from '../controller/section.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(SectionController.getAll))
  .post(asyncHandler(SectionController.create));

router
  .route('/:id')
  .get(asyncHandler(SectionController.getById))
  .patch(asyncHandler(SectionController.update))
  .delete(asyncHandler(SectionController.deleteById));

export default router;
