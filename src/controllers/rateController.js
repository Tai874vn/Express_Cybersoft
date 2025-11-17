import { sendResponse } from "../utils/response.js";
import RateRes from "../models/RateRes.js";

// POST: Add a rating for a restaurant
export const addRating = async (req, res) => {
  try {
    const { user_id, res_id, amount } = req.body;

    if (!user_id || !res_id || !amount) {
      return sendResponse(res, 400, "user_id, res_id, and amount are required");
    }

    // Validate rating amount
    if (amount < 1 || amount > 5) {
      return sendResponse(res, 400, "Rating amount must be between 1 and 5");
    }

    // Check if user already rated this restaurant
    const existing = await RateRes.findByUserAndRestaurant(user_id, res_id);

    if (existing) {
      // Update existing rating
      await RateRes.update(user_id, res_id, amount);

      return sendResponse(res, 200, "Rating updated successfully", {
        user_id,
        res_id,
        amount,
        date_rate: new Date(),
      });
    }

    // Insert new rating
    await RateRes.create(user_id, res_id, amount);

    sendResponse(res, 201, "Rating added successfully", {
      user_id,
      res_id,
      amount,
      date_rate: new Date(),
    });
  } catch (error) {
    console.error("Error adding rating:", error);
    sendResponse(res, 500, "Internal server error");
  }
};

// GET: Get all ratings for a specific restaurant
export const getRatingsByRestaurant = async (req, res) => {
  try {
    const { res_id } = req.params;

    if (!res_id) {
      return sendResponse(res, 400, "res_id is required");
    }

    const ratings = await RateRes.findByRestaurant(res_id);
    const stats = await RateRes.getAverageByRestaurant(res_id);

    sendResponse(res, 200, "Ratings retrieved successfully", {
      averageRating: parseFloat(stats.average_rating).toFixed(2),
      totalRatings: stats.total_ratings,
      ratings,
    });
  } catch (error) {
    console.error("Error getting ratings by restaurant:", error);
    sendResponse(res, 500, "Internal server error");
  }
};

// GET: Get all ratings by a specific user
export const getRatingsByUser = async (req, res) => {
  try {
    const { user_id } = req.params;

    if (!user_id) {
      return sendResponse(res, 400, "user_id is required");
    }

    const ratings = await RateRes.findByUser(user_id);

    sendResponse(res, 200, "User ratings retrieved successfully", ratings);
  } catch (error) {
    console.error("Error getting ratings by user:", error);
    sendResponse(res, 500, "Internal server error");
  }
};
