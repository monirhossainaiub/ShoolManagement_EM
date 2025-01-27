import express from 'express';
import PaymentMethodController from '../controller/paymentMethod.controller';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

router
  .route('/')
  .get(asyncHandler(PaymentMethodController.getAll))
  .post(asyncHandler(PaymentMethodController.create));
 
router
  .route('/:id')
  .get(asyncHandler(PaymentMethodController.getById))
  .patch(asyncHandler(PaymentMethodController.update))
  .delete(asyncHandler(PaymentMethodController.deleteById));

export default router;
