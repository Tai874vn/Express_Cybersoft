import express from 'express';
import {
  addRating,
  getRatingsByRestaurant,
  getRatingsByUser
} from '../controllers/rateController.js';

const router = express.Router();

// POST: Add/Update rating
router.post('/rate-restaurant', addRating);

// GET: Get ratings by restaurant ID
router.get('/get-ratings-by-restaurant/:res_id', getRatingsByRestaurant);

// GET: Get ratings by user ID
router.get('/get-ratings-by-user/:user_id', getRatingsByUser);

export default router;
