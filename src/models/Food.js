import pool from '../config/database.js';

class Food {
  // Get food by ID
  static async findById(foodId) {
    const [rows] = await pool.query(
      `SELECT f.*, ft.type_name
       FROM food f
       LEFT JOIN food_type ft ON f.type_id = ft.type_id
       WHERE f.food_id = ?`,
      [foodId]
    );
    return rows[0];
  }

  // Get all foods
  static async findAll() {
    const [rows] = await pool.query(
      `SELECT f.*, ft.type_name
       FROM food f
       LEFT JOIN food_type ft ON f.type_id = ft.type_id`
    );
    return rows;
  }

  // Get foods by type
  static async findByType(typeId) {
    const [rows] = await pool.query(
      `SELECT f.*, ft.type_name
       FROM food f
       LEFT JOIN food_type ft ON f.type_id = ft.type_id
       WHERE f.type_id = ?`,
      [typeId]
    );
    return rows;
  }

  // Get sub foods for a food item
  static async getSubFoods(foodId) {
    const [rows] = await pool.query(
      'SELECT * FROM sub_food WHERE food_id = ?',
      [foodId]
    );
    return rows;
  }

  // Get sub foods by IDs
  static async getSubFoodsByIds(subIds) {
    if (!subIds || subIds.length === 0) return [];

    const placeholders = subIds.map(() => '?').join(',');
    const [rows] = await pool.query(
      `SELECT sub_id, sub_name, sub_price FROM sub_food WHERE sub_id IN (${placeholders})`,
      subIds
    );
    return rows;
  }
}

export default Food;
