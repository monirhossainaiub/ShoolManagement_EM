import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import HostelTypeController from '../controller/hostel-type.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(HostelTypeController.getAll))
  .post(asyncHandler(HostelTypeController.create));
 
router
  .route('/:id')
  .get(asyncHandler(HostelTypeController.getById))
  .patch(asyncHandler(HostelTypeController.update))
  .delete(asyncHandler(HostelTypeController.deleteById));

export default router;
