import express from 'express';
import DepartmentController from '../controller/department.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(DepartmentController.getAll))
  .post(asyncHandler(DepartmentController.create));
 
router
  .route('/:id')
  .get(asyncHandler(DepartmentController.getById))
  .patch(asyncHandler(DepartmentController.update))
  .delete(asyncHandler(DepartmentController.deleteById));

export default router;
