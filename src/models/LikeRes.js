import pool from '../config/database.js';

class LikeRes {
  // Check if user already liked restaurant
  static async findByUserAndRestaurant(userId, resId) {
    const [rows] = await pool.query(
      'SELECT * FROM like_res WHERE user_id = ? AND res_id = ?',
      [userId, resId]
    );
    return rows[0];
  }

  // Get all likes by restaurant
  static async findByRestaurant(resId) {
    const [rows] = await pool.query(
      `SELECT
        lr.user_id,
        lr.res_id,
        lr.date_like,
        u.full_name,
        u.email
      FROM like_res lr
      INNER JOIN Users u ON lr.user_id = u.user_id
      WHERE lr.res_id = ?
      ORDER BY lr.date_like DESC`,
      [resId]
    );
    return rows;
  }

  // Get all likes by user
  static async findByUser(userId) {
    const [rows] = await pool.query(
      `SELECT
        lr.user_id,
        lr.res_id,
        lr.date_like,
        r.res_name,
        r.image,
        r.desc
      FROM like_res lr
      INNER JOIN restaurant r ON lr.res_id = r.res_id
      WHERE lr.user_id = ?
      ORDER BY lr.date_like DESC`,
      [userId]
    );
    return rows;
  }

  // Create like
  static async create(userId, resId) {
    const [result] = await pool.query(
      'INSERT INTO like_res (user_id, res_id, date_like) VALUES (?, ?, NOW())',
      [userId, resId]
    );
    return result;
  }

  // Delete like
  static async delete(userId, resId) {
    const [result] = await pool.query(
      'DELETE FROM like_res WHERE user_id = ? AND res_id = ?',
      [userId, resId]
    );
    return result.affectedRows;
  }

  // Count likes by restaurant
  static async countByRestaurant(resId) {
    const [rows] = await pool.query(
      'SELECT COUNT(*) as total FROM like_res WHERE res_id = ?',
      [resId]
    );
    return rows[0].total;
  }
}

export default LikeRes;
