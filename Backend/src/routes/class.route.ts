import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import ClassController from '../controller/class.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(ClassController.getAll))
  .post(asyncHandler(ClassController.create));

router
  .route('/:id')
  .get(asyncHandler(ClassController.getById))
  .patch(asyncHandler(ClassController.update))
  .delete(asyncHandler(ClassController.deleteById));

router
.route('/:classId/groups')
.get(asyncHandler(ClassController.retrieveAssignedGroupsToClassAsync))
.post(asyncHandler(ClassController.assignOrRemoveGroupsToClass));

router
.route('/:classId/sections')
.get(asyncHandler(ClassController.retrieveAssignedSectionsToClassAsync))
.post(asyncHandler(ClassController.assignOrRemoveSectionsToClass));

router
.route('/:classId/shifts')
.get(asyncHandler(ClassController.retrieveAssignedShiftsToClassAsync))
.post(asyncHandler(ClassController.assignOrRemoveShiftsToClass));

export default router;
