import { sendResponse } from '../utils/response.js';
import Order from '../models/Order.js';
import Food from '../models/Food.js';
import User from '../models/User.js';

// POST: Create a new order
export const createOrder = async (req, res) => {
  try {
    const { user_id, food_id, amount, code, arr_sub_id } = req.body;

    if (!user_id || !food_id || !amount) {
      return sendResponse(res, 400, 'user_id, food_id, and amount are required');
    }

    // Validate amount
    if (amount <= 0) {
      return sendResponse(res, 400, 'Amount must be greater than 0');
    }

    // Check if user exists
    const user = await User.findById(user_id);

    if (!user) {
      return sendResponse(res, 404, 'User not found');
    }

    // Check if food exists
    const food = await Food.findById(food_id);

    if (!food) {
      return sendResponse(res, 404, 'Food not found');
    }

    // Generate code if not provided
    const orderCode = code || `ORD${Date.now()}`;

    // Insert order
    await Order.create({
      user_id,
      food_id,
      amount,
      code: orderCode,
      arr_sub_id: arr_sub_id || null
    });

    // Get sub_food details if arr_sub_id is provided
    let subFoods = [];
    if (arr_sub_id) {
      const subIds = arr_sub_id.split(',');
      subFoods = await Food.getSubFoodsByIds(subIds);
    }

    sendResponse(res, 201, 'Order created successfully', {
      user_id,
      food_id,
      food_name: food.food_name,
      food_price: food.price,
      amount,
      code: orderCode,
      arr_sub_id,
      sub_foods: subFoods
    });
  } catch (error) {
    console.error('Error creating order:', error);
    sendResponse(res, 500, 'Internal server error');
  }
};

// GET: Get orders by user ID
export const getOrdersByUser = async (req, res) => {
  try {
    const { user_id } = req.params;

    if (!user_id) {
      return sendResponse(res, 400, 'user_id is required');
    }

    const orders = await Order.findByUser(user_id);

    sendResponse(res, 200, 'User orders retrieved successfully', orders);
  } catch (error) {
    console.error('Error getting orders by user:', error);
    sendResponse(res, 500, 'Internal server error');
  }
};
