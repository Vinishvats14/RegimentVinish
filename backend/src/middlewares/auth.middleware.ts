import { Request, Response, NextFunction } from 'express';
import { verifyToken, JWTPayload } from '../utils/jwt';
import { User } from '../modules/users/user.model';

/**
 * Extended Express Request interface with user data
 */
export interface AuthRequest extends Request {
  user?: JWTPayload;
}

/**
 * JWT Authentication Middleware
 * 
 * Extracts and verifies JWT token from Authorization header.
 * Attaches decoded user data (userId, role) to request object.
 * Blocks access if user is soft-deleted.
 * Returns 401 if token is missing or invalid.
 * 
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next function
 */
export async function authenticateToken(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      res.status(401).json({
        success: false,
        message: 'Authorization header is missing',
      });
      return;
    }

    // Extract token from "Bearer <token>" format
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      res.status(401).json({
        success: false,
        message: 'Token is missing. Format: Bearer <token>',
      });
      return;
    }

    // Verify token
    const decoded = verifyToken(token);

    // Check if user is soft-deleted
    const user = await User.findById(decoded.userId);
    if (!user || user.isDeleted) {
      res.status(401).json({
        success: false,
        message: 'Account has been deleted',
      });
      return;
    }

    // Attach user data to request object
    req.user = decoded;

    // Continue to next middleware/route handler
    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid token';
    
    res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    });
  }
}
