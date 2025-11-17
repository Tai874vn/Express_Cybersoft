import pool from '../config/database.js';

class RateRes {
  // Check if user already rated restaurant
  static async findByUserAndRestaurant(userId, resId) {
    const [rows] = await pool.query(
      'SELECT * FROM rate_res WHERE user_id = ? AND res_id = ?',
      [userId, resId]
    );
    return rows[0];
  }

  // Get all ratings by restaurant
  static async findByRestaurant(resId) {
    const [rows] = await pool.query(
      `SELECT
        rr.user_id,
        rr.res_id,
        rr.amount,
        rr.date_rate,
        u.full_name,
        u.email
      FROM rate_res rr
      INNER JOIN Users u ON rr.user_id = u.user_id
      WHERE rr.res_id = ?
      ORDER BY rr.date_rate DESC`,
      [resId]
    );
    return rows;
  }

  // Get all ratings by user
  static async findByUser(userId) {
    const [rows] = await pool.query(
      `SELECT
        rr.user_id,
        rr.res_id,
        rr.amount,
        rr.date_rate,
        r.res_name,
        r.image,
        r.desc
      FROM rate_res rr
      INNER JOIN restaurant r ON rr.res_id = r.res_id
      WHERE rr.user_id = ?
      ORDER BY rr.date_rate DESC`,
      [userId]
    );
    return rows;
  }

  // Create rating
  static async create(userId, resId, amount) {
    const [result] = await pool.query(
      'INSERT INTO rate_res (user_id, res_id, amount, date_rate) VALUES (?, ?, ?, NOW())',
      [userId, resId, amount]
    );
    return result;
  }

  // Update rating
  static async update(userId, resId, amount) {
    const [result] = await pool.query(
      'UPDATE rate_res SET amount = ?, date_rate = NOW() WHERE user_id = ? AND res_id = ?',
      [amount, userId, resId]
    );
    return result.affectedRows;
  }

  // Get average rating for restaurant
  static async getAverageByRestaurant(resId) {
    const [rows] = await pool.query(
      `SELECT
        COUNT(*) as total_ratings,
        COALESCE(AVG(amount), 0) as average_rating
      FROM rate_res
      WHERE res_id = ?`,
      [resId]
    );
    return rows[0];
  }
}

export default RateRes;
