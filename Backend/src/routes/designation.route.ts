import express from 'express';
import DesignationController from '../controller/designation.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(DesignationController.getAll))
  .post(asyncHandler(DesignationController.create));
 
router
  .route('/:id')
  .get(asyncHandler(DesignationController.getById))
  .patch(asyncHandler(DesignationController.update))
  .delete(asyncHandler(DesignationController.deleteById));

export default router;
