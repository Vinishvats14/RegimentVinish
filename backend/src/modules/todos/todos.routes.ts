import { Router } from 'express';
import { authenticateToken } from '../../middlewares/auth.middleware';
import {
  createTodoController,
  getTodosController,
  getTodoController,
  updateTodoController,
  deleteTodoController,
} from './todos.controller';

const router = Router();

/**
 * All todo routes require authentication
 */
router.post('/', authenticateToken, createTodoController);
router.get('/', authenticateToken, getTodosController);
router.get('/:id', authenticateToken, getTodoController);
router.put('/:id', authenticateToken, updateTodoController);
router.delete('/:id', authenticateToken, deleteTodoController);

export default router;
