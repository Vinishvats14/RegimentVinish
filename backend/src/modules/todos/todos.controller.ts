import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} from './todos.service';

/**
 * Create a new todo
 * POST /todos
 */
export async function createTodoController(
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

    const { title, description, completed } = req.body;

    // Validate required fields
    if (!title) {
      res.status(400).json({
        success: false,
        message: 'Title is required',
      });
      return;
    }

    const todo = await createTodo(req.user.userId, {
      title,
      description,
      completed,
    });

    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: todo,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to create todo';
    
    res.status(400).json({
      success: false,
      message,
    });
  }
}

/**
 * Get todos with pagination
 * GET /todos?page=1&limit=10
 */
export async function getTodosController(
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

    // Parse pagination parameters
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    // Validate pagination parameters
    if (page < 1) {
      res.status(400).json({
        success: false,
        message: 'Page must be greater than 0',
      });
      return;
    }

    if (limit < 1 || limit > 100) {
      res.status(400).json({
        success: false,
        message: 'Limit must be between 1 and 100',
      });
      return;
    }

    const result = await getTodos(req.user.userId, page, limit);

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get todos';
    
    res.status(500).json({
      success: false,
      message,
    });
  }
}

/**
 * Get a single todo by ID
 * GET /todos/:id
 */
export async function getTodoController(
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

    const { id } = req.params;

    const todo = await getTodoById(id, req.user.userId);

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get todo';
    
    if (message === 'Todo not found') {
      res.status(404).json({
        success: false,
        message,
      });
    } else {
      res.status(500).json({
        success: false,
        message,
      });
    }
  }
}

/**
 * Update a todo
 * PUT /todos/:id
 */
export async function updateTodoController(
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

    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Validate that at least one field is provided
    if (!title && description === undefined && completed === undefined) {
      res.status(400).json({
        success: false,
        message: 'At least one field (title, description, or completed) is required',
      });
      return;
    }

    const updateData: { title?: string; description?: string; completed?: boolean } = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (completed !== undefined) updateData.completed = completed;

    const updatedTodo = await updateTodo(id, req.user.userId, updateData);

    res.status(200).json({
      success: true,
      message: 'Todo updated successfully',
      data: updatedTodo,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update todo';
    
    if (message === 'Todo not found') {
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
 * Delete a todo
 * DELETE /todos/:id
 */
export async function deleteTodoController(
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

    const { id } = req.params;

    await deleteTodo(id, req.user.userId);

    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully',
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete todo';
    
    if (message === 'Todo not found') {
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
