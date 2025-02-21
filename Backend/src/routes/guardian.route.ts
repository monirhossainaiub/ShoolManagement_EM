// src/routes/guardian.route.ts
import express from 'express';
import GuardianController from '../controller/guardian.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  // .get(asyncHandler(GuardianController.getAll)) // Fetch all guardians
  .post(asyncHandler(GuardianController.create)); // Create a new guardian

// router
//   .route('/:id')
//   .get(asyncHandler(GuardianController.getById)) // Fetch a guardian by ID
//   .patch(asyncHandler(GuardianController.update)) // Update a guardian
//   .delete(asyncHandler(GuardianController.deleteById)); // Delete a guardian

export default router;