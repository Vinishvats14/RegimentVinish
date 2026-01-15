import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import { UserRole } from '../modules/users/user.model';

/**
 * Role-based authorization middleware factory
 * 
 * Creates a middleware that restricts access based on user roles.
 * Must be used after authenticateToken middleware.
 * 
 * @param allowedRoles - Array of roles that are allowed to access the route
 * @returns Express middleware function
 */
export function requireRole(allowedRoles: UserRole[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    // Check if user is authenticated (should be set by authenticateToken middleware)
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
      return;
    }

    // Check if user role is in the allowed roles
    const userRole = req.user.role as UserRole;
    
    if (!allowedRoles.includes(userRole)) {
      res.status(403).json({
        success: false,
        message: 'Access forbidden. Insufficient permissions.',
      });
      return;
    }

    // User has required role, continue to next middleware/route handler
    next();
  };
}

/**
 * Middleware that allows only ADMIN users
 * 
 * Usage:
 * router.get('/admin-only', authenticateToken, adminOnly, adminController);
 */
export const adminOnly = requireRole([UserRole.ADMIN]);
