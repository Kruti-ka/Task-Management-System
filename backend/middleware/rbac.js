// Role-Based Access Control Middleware

// Middleware to check if user has required role
const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required'
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Access denied. Required role: ${allowedRoles.join(' or ')}`
            });
        }

        next();
    };
};

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin privileges required.'
        });
    }

    next();
};

// Middleware to check if user owns the resource or is admin
const isOwnerOrAdmin = (resourceUserIdGetter) => {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: 'Authentication required'
                });
            }

            // Admin can access any resource
            if (req.user.role === 'admin') {
                return next();
            }

            // Get the user ID of the resource owner
            const resourceUserId = await resourceUserIdGetter(req);

            // Check if current user owns the resource
            if (req.user.id !== resourceUserId) {
                return res.status(403).json({
                    success: false,
                    message: 'Access denied. You can only access your own resources.'
                });
            }

            next();
        } catch (error) {
            console.error('Authorization error:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error during authorization'
            });
        }
    };
};

module.exports = {
    authorize,
    isAdmin,
    isOwnerOrAdmin
};
