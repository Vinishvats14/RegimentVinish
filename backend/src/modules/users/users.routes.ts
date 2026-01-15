import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth.middleware';
import { adminOnly } from '../../middlewares/role.middleware';
import {
  getProfileController,
  updateProfileController,
  deleteProfileController,
  getAllUsersController,
  updateUserController,
  deleteUserController,
} from './users.controller';

const router = Router();

/**
 * User profile routes (authenticated users only)
 */
router.get('/profile', authenticateToken, getProfileController);
router.put('/profile', authenticateToken, updateProfileController);
router.delete('/profile', authenticateToken, deleteProfileController);

/**
 * Admin routes (admin only)
 */
router.get('/', authenticateToken, adminOnly, getAllUsersController);
router.put('/:id', authenticateToken, adminOnly, updateUserController);
router.delete('/:id', authenticateToken, adminOnly, deleteUserController);

export default router;
