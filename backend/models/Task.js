const { pool } = require('../config/database');

class Task {
    // Create a new task
    static async create({ title, description, status = 'pending', userId }) {
        const query = `
      INSERT INTO tasks (title, description, status, user_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

        const result = await pool.query(query, [title, description, status, userId]);
        return result.rows[0];
    }

    // Get all tasks with pagination and filtering
    static async findAll({ page = 1, limit = 10, status, userId, isAdmin = false }) {
        const offset = (page - 1) * limit;
        let query = 'SELECT * FROM tasks';
        let countQuery = 'SELECT COUNT(*) FROM tasks';
        const params = [];
        const conditions = [];
        let paramIndex = 1;

        // Filter by user if not admin
        if (!isAdmin && userId) {
            conditions.push(`user_id = $${paramIndex}`);
            params.push(userId);
            paramIndex++;
        }

        // Filter by status if provided
        if (status) {
            conditions.push(`status = $${paramIndex}`);
            params.push(status);
            paramIndex++;
        }

        // Add WHERE clause if conditions exist
        if (conditions.length > 0) {
            const whereClause = ' WHERE ' + conditions.join(' AND ');
            query += whereClause;
            countQuery += whereClause;
        }

        // Add ordering and pagination
        query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
        params.push(limit, offset);

        // Execute queries
        const [tasksResult, countResult] = await Promise.all([
            pool.query(query, params),
            pool.query(countQuery, params.slice(0, -2)) // Remove limit and offset for count
        ]);

        const totalTasks = parseInt(countResult.rows[0].count);
        const totalPages = Math.ceil(totalTasks / limit);

        return {
            tasks: tasksResult.rows,
            pagination: {
                currentPage: page,
                totalPages,
                totalTasks,
                limit
            }
        };
    }

    // Find task by ID
    static async findById(id) {
        const query = 'SELECT * FROM tasks WHERE id = $1';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Update task
    static async update(id, { title, description, status }) {
        const updates = [];
        const params = [];
        let paramIndex = 1;

        if (title !== undefined) {
            updates.push(`title = $${paramIndex}`);
            params.push(title);
            paramIndex++;
        }

        if (description !== undefined) {
            updates.push(`description = $${paramIndex}`);
            params.push(description);
            paramIndex++;
        }

        if (status !== undefined) {
            updates.push(`status = $${paramIndex}`);
            params.push(status);
            paramIndex++;
        }

        updates.push(`updated_at = CURRENT_TIMESTAMP`);
        params.push(id);

        const query = `
      UPDATE tasks 
      SET ${updates.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

        const result = await pool.query(query, params);
        return result.rows[0];
    }

    // Delete task
    static async delete(id) {
        const query = 'DELETE FROM tasks WHERE id = $1 RETURNING *';
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    // Check if user owns the task
    static async isOwner(taskId, userId) {
        const query = 'SELECT user_id FROM tasks WHERE id = $1';
        const result = await pool.query(query, [taskId]);

        if (!result.rows[0]) return false;
        return result.rows[0].user_id === userId;
    }
}

module.exports = Task;
