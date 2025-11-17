import pool from '../config/database.js';

class Restaurant {
  // Get restaurant by ID
  static async findById(resId) {
    const [rows] = await pool.query(
      'SELECT * FROM restaurant WHERE res_id = ?',
      [resId]
    );
    return rows[0];
  }

  // Get all restaurants
  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM restaurant');
    return rows;
  }

  // Get restaurants with like count
  static async findAllWithLikes() {
    const [rows] = await pool.query(`
      SELECT
        r.*,
        COUNT(DISTINCT lr.user_id) as total_likes
      FROM restaurant r
      LEFT JOIN like_res lr ON r.res_id = lr.res_id
      GROUP BY r.res_id
      ORDER BY total_likes DESC
    `);
    return rows;
  }

  // Get restaurants with ratings
  static async findAllWithRatings() {
    const [rows] = await pool.query(`
      SELECT
        r.*,
        COUNT(DISTINCT rr.user_id) as total_ratings,
        COALESCE(AVG(rr.amount), 0) as average_rating
      FROM restaurant r
      LEFT JOIN rate_res rr ON r.res_id = rr.res_id
      GROUP BY r.res_id
      ORDER BY average_rating DESC
    `);
    return rows;
  }

  // Create new restaurant
  static async create(restaurantData) {
    const { res_name, image, desc } = restaurantData;
    const [result] = await pool.query(
      'INSERT INTO restaurant (res_name, image, `desc`) VALUES (?, ?, ?)',
      [res_name, image, desc]
    );
    return result.insertId;
  }

  // Update restaurant
  static async update(resId, restaurantData) {
    const { res_name, image, desc } = restaurantData;
    const [result] = await pool.query(
      'UPDATE restaurant SET res_name = ?, image = ?, `desc` = ? WHERE res_id = ?',
      [res_name, image, desc, resId]
    );
    return result.affectedRows;
  }

  // Delete restaurant
  static async delete(resId) {
    const [result] = await pool.query(
      'DELETE FROM restaurant WHERE res_id = ?',
      [resId]
    );
    return result.affectedRows;
  }
}

export default Restaurant;
