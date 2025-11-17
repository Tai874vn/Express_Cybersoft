import express from 'express';
import {
  getAllRestaurants,
  getRestaurantsWithLikes,
  getRestaurantsWithRatings,
  getRestaurantById
} from '../controllers/restaurantController.js';

const router = express.Router();

// GET: Get all restaurants
router.get('/restaurants', getRestaurantsWithRatings);

// GET: Get restaurant by ID
router.get('/restaurants/:res_id', getRestaurantById);

// GET: Get restaurants with likes
router.get('/restaurants-with-likes', getRestaurantsWithLikes);

export default router;
