import express from 'express';
import {
  createOrder,
  getOrdersByUser
} from '../controllers/orderController.js';

const router = express.Router();

// POST: Create order
router.post('/create-order', createOrder);

// GET: Get orders by user ID
router.get('/get-orders-by-user/:user_id', getOrdersByUser);

export default router;
