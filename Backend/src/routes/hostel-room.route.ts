import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import HostelController from '../controller/hostel-room.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(HostelController.getAll))
  .post(asyncHandler(HostelController.create));

router
  .route('/:id')
  .get(asyncHandler(HostelController.getById))
  .patch(asyncHandler(HostelController.update))
  .delete(asyncHandler(HostelController.deleteById));

export default router;
