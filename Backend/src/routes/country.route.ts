import CountryController from '../controller/country.controller';
import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

// Using asyncHandler in route handlers
router
  .route('/')
  .get(asyncHandler(CountryController.getCountries))
  .post(asyncHandler(CountryController.createCountry));

router
  .route('/:id')
  .get(asyncHandler(CountryController.getCountry))
  .patch(asyncHandler(CountryController.updateCountry))
  .delete(asyncHandler(CountryController.deleteCountry));

export default router;

