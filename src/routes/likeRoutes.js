import express from 'express';
import {
  likeRestaurant,
  unlikeRestaurant,
  getLikesByRestaurant,
  getLikesByUser
} from '../controllers/likeController.js';

const router = express.Router();

// POST: Like a restaurant
router.post('/like-restaurant', likeRestaurant);

// DELETE: Unlike a restaurant
router.post('/unlike-restaurant', unlikeRestaurant);

// GET: Get likes by restaurant ID
router.get('/get-likes-by-restaurant/:res_id', getLikesByRestaurant);

// GET: Get likes by user ID
router.get('/get-likes-by-user/:user_id', getLikesByUser);

export default router;
