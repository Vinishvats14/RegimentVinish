import jwt from 'jsonwebtoken';

export interface JWTPayload {
  userId: string;
  role: string;
}

/**
 * Generates a JWT token with userId and role
 * @param payload - User ID and role
 * @returns JWT token string
 */
export function generateToken(payload: JWTPayload): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  return jwt.sign(payload, secret, {
    expiresIn: '1d',
  });
}

/**
 * Verifies a JWT token and returns the payload
 * @param token - JWT token string
 * @returns Decoded token payload
 */
export function verifyToken(token: string): JWTPayload {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  return jwt.verify(token, secret) as JWTPayload;
}
