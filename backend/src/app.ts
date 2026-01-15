import express, { Express } from 'express';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes';
import usersRoutes from './modules/users/users.routes';
import todosRoutes from './modules/todos/todos.routes';

/**
 * Creates and configures the Express application
 * @returns Configured Express app instance
 */
export function createApp(): Express {
  const app = express();

  // Enable CORS
  app.use(cors());

  // JSON middleware for parsing request bodies
  app.use(express.json());

  // Basic health check endpoint
  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'Server is running' });
  });

  // Auth routes
  app.use('/auth', authRoutes);

  // Users routes
  app.use('/users', usersRoutes);

  // Todos routes
  app.use('/todos', todosRoutes);

  return app;
}
