import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import {
  getUserById,
  updateUserProfile,
  softDeleteUser,
  getAllUsers,
  updateUserById,
  deleteUserById,
} from './users.service';

/**
 * Get current user's profile
 * GET /users/profile
 */
export async function getProfileController(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
      return;
    }

    const user = await getUserById(req.user.userId);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get profile';
    
    res.status(404).json({
      success: false,
      message,
    });
  }
}

/**
 * Update current user's profile
 * PUT /users/profile
 */
export async function updateProfileController(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
      return;
    }

    const { name, email } = req.body;

    // Validate that at least one field is provided
    if (!name && !email) {
      res.status(400).json({
        success: false,
        message: 'At least one field (name or email) is required',
      });
      return;
    }

    const updateData: { name?: string; email?: string } = {};
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;

    const updatedUser = await updateUserProfile(req.user.userId, updateData);

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update profile';
    
    if (message === 'Email already exists') {
      res.status(409).json({
        success: false,
        message,
      });
    } else {
      res.status(400).json({
        success: false,
        message,
      });
    }
  }
}

/**
 * Soft delete current user's account
 * DELETE /users/profile
 */
export async function deleteProfileController(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required',
      });
      return;
    }

    await softDeleteUser(req.user.userId);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete account';
    
    res.status(400).json({
      success: false,
      message,
    });
  }
}

/**
 * Get all users (admin only)
 * GET /users
 */
export async function getAllUsersController(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const users = await getAllUsers();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get users';
    
    res.status(500).json({
      success: false,
      message,
    });
  }
}

/**
 * Update any user by ID (admin only)
 * PUT /users/:id
 */
export async function updateUserController(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    // Validate that at least one field is provided
    if (!name && !email) {
      res.status(400).json({
        success: false,
        message: 'At least one field (name or email) is required',
      });
      return;
    }

    const updateData: { name?: string; email?: string } = {};
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;

    const updatedUser = await updateUserById(id, updateData);

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update user';
    
    if (message === 'Email already exists') {
      res.status(409).json({
        success: false,
        message,
      });
    } else if (message === 'User not found') {
      res.status(404).json({
        success: false,
        message,
      });
    } else {
      res.status(400).json({
        success: false,
        message,
      });
    }
  }
}

/**
 * Soft delete any user by ID (admin only)
 * DELETE /users/:id
 */
export async function deleteUserController(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    const { id } = req.params;

    await deleteUserById(id);

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete user';
    
    if (message === 'User not found') {
      res.status(404).json({
        success: false,
        message,
      });
    } else {
      res.status(400).json({
        success: false,
        message,
      });
    }
  }
}
