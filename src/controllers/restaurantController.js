import { sendResponse } from '../utils/response.js';
import Restaurant from '../models/Restaurant.js';

// GET: Get all restaurants
export const getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.findAll();
    sendResponse(res, 200, 'Restaurants retrieved successfully', restaurants);
  } catch (error) {
    console.error('Error getting restaurants:', error);
    sendResponse(res, 500, 'Internal server error');
  }
};

// GET: Get all restaurants with likes
export const getRestaurantsWithLikes = async (req, res) => {
  try {
    const restaurants = await Restaurant.findAllWithLikes();
    sendResponse(res, 200, 'Restaurants retrieved successfully', restaurants);
  } catch (error) {
    console.error('Error getting restaurants with likes:', error);
    sendResponse(res, 500, 'Internal server error');
  }
};

// GET: Get all restaurants with ratings
export const getRestaurantsWithRatings = async (req, res) => {
  try {
    const restaurants = await Restaurant.findAllWithRatings();
    sendResponse(res, 200, 'Restaurants retrieved successfully', restaurants);
  } catch (error) {
    console.error('Error getting restaurants with ratings:', error);
    sendResponse(res, 500, 'Internal server error');
  }
};

// GET: Get restaurant by ID
export const getRestaurantById = async (req, res) => {
  try {
    const { res_id } = req.params;

    if (!res_id) {
      return sendResponse(res, 400, 'res_id is required');
    }

    const restaurant = await Restaurant.findById(res_id);

    if (!restaurant) {
      return sendResponse(res, 404, 'Restaurant not found');
    }

    sendResponse(res, 200, 'Restaurant retrieved successfully', restaurant);
  } catch (error) {
    console.error('Error getting restaurant:', error);
    sendResponse(res, 500, 'Internal server error');
  }
};
