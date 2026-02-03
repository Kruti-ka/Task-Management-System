const Joi = require('joi');

// Validation middleware factory
const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false, // Return all errors, not just the first one
            stripUnknown: true // Remove unknown fields
        });

        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));

            return res.status(400).json({
                success: false,
                message: 'Validation error',
                errors
            });
        }

        // Replace req.body with sanitized value
        req.body = value;
        next();
    };
};

// User registration validation schema
const registerSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .lowercase()
        .trim()
        .messages({
            'string.email': 'Please provide a valid email address',
            'any.required': 'Email is required'
        }),
    password: Joi.string()
        .min(6)
        .required()
        .messages({
            'string.min': 'Password must be at least 6 characters long',
            'any.required': 'Password is required'
        }),
    role: Joi.string()
        .valid('user', 'admin')
        .default('user')
});

// User login validation schema
const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .lowercase()
        .trim()
        .messages({
            'string.email': 'Please provide a valid email address',
            'any.required': 'Email is required'
        }),
    password: Joi.string()
        .required()
        .messages({
            'any.required': 'Password is required'
        })
});

// Task creation validation schema
const createTaskSchema = Joi.object({
    title: Joi.string()
        .min(3)
        .max(255)
        .required()
        .trim()
        .messages({
            'string.min': 'Title must be at least 3 characters long',
            'string.max': 'Title cannot exceed 255 characters',
            'any.required': 'Title is required'
        }),
    description: Joi.string()
        .allow('', null)
        .max(2000)
        .trim()
        .messages({
            'string.max': 'Description cannot exceed 2000 characters'
        }),
    status: Joi.string()
        .valid('pending', 'in_progress', 'completed')
        .default('pending')
});

// Task update validation schema
const updateTaskSchema = Joi.object({
    title: Joi.string()
        .min(3)
        .max(255)
        .trim()
        .messages({
            'string.min': 'Title must be at least 3 characters long',
            'string.max': 'Title cannot exceed 255 characters'
        }),
    description: Joi.string()
        .allow('', null)
        .max(2000)
        .trim()
        .messages({
            'string.max': 'Description cannot exceed 2000 characters'
        }),
    status: Joi.string()
        .valid('pending', 'in_progress', 'completed')
}).min(1); // At least one field must be provided

module.exports = {
    validate,
    registerSchema,
    loginSchema,
    createTaskSchema,
    updateTaskSchema
};
