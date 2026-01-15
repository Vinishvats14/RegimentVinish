import { Request, Response } from 'express';
import { signup, login } from './auth.service';

/**
 * Handles user signup
 * POST /auth/signup
 */
export async function signupController(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      res.status(400).json({
        success: false,
        message: 'Name, email, and password are required',
      });
      return;
    }

    const result = await signup({ name, email, password });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Signup failed';
    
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
 * Handles user login
 * POST /auth/login
 */
export async function loginController(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
      return;
    }

    const result = await login({ email, password });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Login failed';
    
    res.status(401).json({
      success: false,
      message,
    });
  }
}
