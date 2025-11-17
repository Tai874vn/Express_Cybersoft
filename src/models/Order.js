import pool from '../config/database.js';

class Order {
  // Get orders by user
  static async findByUser(userId) {
    const [rows] = await pool.query(
      `SELECT
        o.user_id,
        o.food_id,
        o.amount,
        o.code,
        o.arr_sub_id,
        f.food_name,
        f.image,
        f.price,
        f.desc
      FROM \`order\` o
      INNER JOIN food f ON o.food_id = f.food_id
      WHERE o.user_id = ?`,
      [userId]
    );
    return rows;
  }

  // Get order by code
  static async findByCode(code) {
    const [rows] = await pool.query(
      `SELECT
        o.*,
        f.food_name,
        f.price,
        u.full_name as user_name
      FROM \`order\` o
      INNER JOIN food f ON o.food_id = f.food_id
      INNER JOIN Users u ON o.user_id = u.user_id
      WHERE o.code = ?`,
      [code]
    );
    return rows[0];
  }

  // Create order
  static async create(orderData) {
    const { user_id, food_id, amount, code, arr_sub_id } = orderData;
    const [result] = await pool.query(
      'INSERT INTO `order` (user_id, food_id, amount, code, arr_sub_id) VALUES (?, ?, ?, ?, ?)',
      [user_id, food_id, amount, code, arr_sub_id || null]
    );
    return result;
  }

  // Get all orders
  static async findAll() {
    const [rows] = await pool.query(
      `SELECT
        o.*,
        f.food_name,
        f.price,
        u.full_name as user_name,
        u.email
      FROM \`order\` o
      INNER JOIN food f ON o.food_id = f.food_id
      INNER JOIN Users u ON o.user_id = u.user_id
      ORDER BY o.code DESC`
    );
    return rows;
  }
}

export default Order;
