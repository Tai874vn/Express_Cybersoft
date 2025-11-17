import { sendResponse } from "../utils/response.js";
import LikeRes from "../models/LikeRes.js";

export const likeRestaurant = async (req, res) => {
  try {
    const { user_id, res_id } = req.body;

    if (!user_id || !res_id) {
      return sendResponse(res, 400, "user_id and res_id are required");
    }

    // Check if already liked
    const existing = await LikeRes.findByUserAndRestaurant(user_id, res_id);

    if (existing) {
      return sendResponse(res, 400, "User already liked this restaurant");
    }

    // Create like
    await LikeRes.create(user_id, res_id);

    sendResponse(res, 201, "Restaurant liked successfully", {
      user_id,
      res_id,
      date_like: new Date(),
    });
  } catch (error) {
    console.error("Error liking restaurant:", error);
    sendResponse(res, 500, "Internal server error");
  }
};

// DELETE: Unlike a restaurant
export const unlikeRestaurant = async (req, res) => {
  try {
    const { user_id, res_id } = req.body;

    if (!user_id || !res_id) {
      return sendResponse(res, 400, "user_id and res_id are required");
    }

    // Check if like exists
    const existing = await LikeRes.findByUserAndRestaurant(user_id, res_id);

    if (!existing) {
      return sendResponse(res, 404, "Like not found");
    }

    // Delete like
    await LikeRes.delete(user_id, res_id);

    sendResponse(res, 200, "Restaurant unliked successfully");
  } catch (error) {
    console.error("Error unliking restaurant:", error);
    sendResponse(res, 500, "Internal server error");
  }
};

// GET: Get all likes for a specific restaurant
export const getLikesByRestaurant = async (req, res) => {
  try {
    const { res_id } = req.params;

    if (!res_id) {
      return sendResponse(res, 400, "res_id is required");
    }

    const likes = await LikeRes.findByRestaurant(res_id);

    sendResponse(res, 200, "Likes retrieved successfully", likes);
  } catch (error) {
    console.error("Error getting likes by restaurant:", error);
    sendResponse(res, 500, "Internal server error");
  }
};

// GET: Get all likes by a specific user
export const getLikesByUser = async (req, res) => {
  try {
    const { user_id } = req.params;

    if (!user_id) {
      return sendResponse(res, 400, "user_id is required");
    }

    const likes = await LikeRes.findByUser(user_id);

    sendResponse(res, 200, "User likes retrieved successfully", likes);
  } catch (error) {
    console.error("Error getting likes by user:", error);
    sendResponse(res, 500, "Internal server error");
  }
};
