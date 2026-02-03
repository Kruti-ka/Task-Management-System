const Task = require('../models/Task');

// @desc    Get all tasks (with pagination and filtering)
// @route   GET /api/v1/tasks
// @access  Private
const getTasks = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, status } = req.query;
        const isAdmin = req.user.role === 'admin';

        const result = await Task.findAll({
            page: parseInt(page),
            limit: parseInt(limit),
            status,
            userId: req.user.id,
            isAdmin
        });

        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single task by ID
// @route   GET /api/v1/tasks/:id
// @access  Private
const getTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        // Check if user owns the task or is admin
        if (task.user_id !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You can only view your own tasks.'
            });
        }

        res.status(200).json({
            success: true,
            data: { task }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new task
// @route   POST /api/v1/tasks
// @access  Private
const createTask = async (req, res, next) => {
    try {
        const { title, description, status } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: { task }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update task
// @route   PUT /api/v1/tasks/:id
// @access  Private (Owner or Admin)
const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;

        // Check if task exists
        const existingTask = await Task.findById(id);
        if (!existingTask) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        // Check if user owns the task or is admin
        if (existingTask.user_id !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You can only update your own tasks.'
            });
        }

        // Update task
        const task = await Task.update(id, { title, description, status });

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: { task }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete task
// @route   DELETE /api/v1/tasks/:id
// @access  Private (Owner or Admin)
const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Check if task exists
        const existingTask = await Task.findById(id);
        if (!existingTask) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        // Check if user owns the task or is admin
        if (existingTask.user_id !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You can only delete your own tasks.'
            });
        }

        // Delete task
        await Task.delete(id);

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};
