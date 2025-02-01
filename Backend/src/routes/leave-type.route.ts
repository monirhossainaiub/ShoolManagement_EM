import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import LeaveTypeController from '../controller/leave-type.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(LeaveTypeController.getAll))
  .post(asyncHandler(LeaveTypeController.create));
 
router
  .route('/:id')
  .get(asyncHandler(LeaveTypeController.getById))
  .patch(asyncHandler(LeaveTypeController.update))
  .delete(asyncHandler(LeaveTypeController.deleteById));

export default router;
