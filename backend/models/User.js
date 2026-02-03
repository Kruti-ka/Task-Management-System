const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    // Create a new user
    static async create({ email, password, role = 'user' }) {
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = `
      INSERT INTO users (email, password_hash, role)
      VALUES ($1, $2, $3)
      RETURNING id, email, role, created_at
    `;

        const result = await pool.query(query, [email, hashedPassword, role]);
        return result.rows[0];
    }

    // Find user by email
    static async findByEmail(email) {
        const query = 'SELECT * FROM users WHERE email = $1';
        const result = await pool.query(query, [email]);
        return result.rows[0];
    }

    // Find user by ID
    static async findById(id) {
        const query = 'SELECT id, email, role, created_at FROM users WHERE id = $1';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Verify password
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Get all users (admin only)
    static async findAll() {
        const query = 'SELECT id, email, role, created_at FROM users ORDER BY created_at DESC';
        const result = await pool.query(query);
        return result.rows;
    }

    // Update user role (admin only)
    static async updateRole(userId, newRole) {
        const query = `
      UPDATE users 
      SET role = $1 
      WHERE id = $2 
      RETURNING id, email, role, created_at
    `;
        const result = await pool.query(query, [newRole, userId]);
        return result.rows[0];
    }

    // Delete user
    static async delete(userId) {
        const query = 'DELETE FROM users WHERE id = $1 RETURNING id';
        const result = await pool.query(query, [userId]);
        return result.rows[0];
    }
}

module.exports = User;
