import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';
import ContractTypeController from '../controller/contract-type.controller';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(ContractTypeController.getAll))
  .post(asyncHandler(ContractTypeController.create));
 
router
  .route('/:id')
  .get(asyncHandler(ContractTypeController.getById))
  .patch(asyncHandler(ContractTypeController.update))
  .delete(asyncHandler(ContractTypeController.deleteById));

export default router;
