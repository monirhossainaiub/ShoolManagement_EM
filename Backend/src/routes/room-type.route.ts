import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import RoomTypeController from '../controller/room-type.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(RoomTypeController.getAll))
  .post(asyncHandler(RoomTypeController.create));
 
router
  .route('/:id')
  .get(asyncHandler(RoomTypeController.getById))
  .patch(asyncHandler(RoomTypeController.update))
  .delete(asyncHandler(RoomTypeController.deleteById));

export default router;
