// src/routes/file.route.ts
import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import FileController from '../controller/file.controller';

const router = express.Router();

router
  .route('/')
  .post(asyncHandler(FileController.uploadFiles)); // Upload files

router
  .route('/:id')
  .get(asyncHandler(FileController.getFileById)) // Fetch a file by ID
  .delete(asyncHandler(FileController.deleteFile)); // Delete a file by ID

export default router;