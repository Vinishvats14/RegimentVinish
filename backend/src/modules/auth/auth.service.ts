import bcrypt from 'bcrypt';
import { User, IUser } from '../users/user.model';
import { generateToken } from '../../utils/jwt';

export interface SignupData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  token: string;
}

/**
 * Signs up a new user
 * @param signupData - User signup data
 * @returns User data and JWT token
 * @throws Error if email already exists
 */
export async function signup(signupData: SignupData): Promise<AuthResponse> {
  const { name, email, password } = signupData;

  // Check if user already exists
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new Error('Email already exists');
  }

  // Hash password
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // Create new user
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
  });

  // Generate JWT token
  const token = generateToken({
    userId: user._id.toString(),
    role: user.role,
  });

  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
}

/**
 * Logs in an existing user
 * @param loginData - User login credentials
 * @returns User data and JWT token
 * @throws Error if credentials are invalid or user is deleted
 */
export async function login(loginData: LoginData): Promise<AuthResponse> {
  const { email, password } = loginData;

  // Find user by email
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Check if user is deleted
  if (user.isDeleted) {
    throw new Error('Account has been deleted');
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  // Generate JWT token
  const token = generateToken({
    userId: user._id.toString(),
    role: user.role,
  });

  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
}
