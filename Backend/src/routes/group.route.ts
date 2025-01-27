// src/routes/group.route.ts
import express from 'express';
import GroupController from '../controller/group.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(GroupController.getAll))
  .post(asyncHandler(GroupController.create));

router
  .route('/:id')
  .get(asyncHandler(GroupController.getById))
  .patch(asyncHandler(GroupController.update))
  .delete(asyncHandler(GroupController.deleteById));

export default router;
