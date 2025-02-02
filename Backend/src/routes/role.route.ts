import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import RoleController from '../controller/role.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(RoleController.getAll))
  .post(asyncHandler(RoleController.create));
 
router
  .route('/:id')
  .get(asyncHandler(RoleController.getById))
  .patch(asyncHandler(RoleController.update))
  .delete(asyncHandler(RoleController.deleteById));

export default router;
