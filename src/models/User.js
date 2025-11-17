import pool from '../config/database.js';

class User {
  // Get user by ID
  static async findById(userId) {
    const [rows] = await pool.query(
      'SELECT user_id, full_name, email FROM Users WHERE user_id = ?',
      [userId]
    );
    return rows[0];
  }

  // Get all users
  static async findAll() {
    const [rows] = await pool.query(
      'SELECT user_id, full_name, email FROM Users'
    );
    return rows;
  }

  // Create new user
  static async create(userData) {
    const { full_name, email, password } = userData;
    const [result] = await pool.query(
      'INSERT INTO Users (full_name, email, password) VALUES (?, ?, ?)',
      [full_name, email, password]
    );
    return result.insertId;
  }

  // Update user
  static async update(userId, userData) {
    const { full_name, email } = userData;
    const [result] = await pool.query(
      'UPDATE Users SET full_name = ?, email = ? WHERE user_id = ?',
      [full_name, email, userId]
    );
    return result.affectedRows;
  }

  // Delete user
  static async delete(userId) {
    const [result] = await pool.query(
      'DELETE FROM Users WHERE user_id = ?',
      [userId]
    );
    return result.affectedRows;
  }
}

export default User;
