# Authentication Flow

This document explains how user authentication works in the application, from signup to accessing protected routes.

## Overview

The application uses JWT (JSON Web Tokens) for authentication. Users sign up, log in, and receive a token that they use to access protected routes.

## Signup Process

1. **User submits credentials**: Name, email, and password
2. **Check for existing user**: Verify if email already exists in database
3. **Hash password**: Use bcrypt to hash the password (never store plain passwords)
4. **Create user**: Save new user to database with hashed password
5. **Generate JWT**: Create a token containing userId and role
6. **Return response**: Send back user data and token

```
Signup Flow:
User Input → Check Email Exists → Hash Password → Create User → Generate JWT → Return Token
```

## Login Process

1. **User submits credentials**: Email and password
2. **Find user**: Look up user by email in database
3. **Check if deleted**: Verify user account is not soft-deleted
4. **Verify password**: Compare submitted password with hashed password using bcrypt
5. **Generate JWT**: Create a token containing userId and role
6. **Return response**: Send back user data and token

```
Login Flow:
User Input → Find User → Check Not Deleted → Verify Password → Generate JWT → Return Token
```

## JWT Token Structure

The JWT token contains:
- **userId**: Unique identifier for the user
- **role**: User's role (USER or ADMIN)
- **expiry**: Token expires after 1 day

The token is signed using `JWT_SECRET` from environment variables, ensuring it cannot be tampered with.

## Protected Routes

Protected routes require authentication. Here's how it works:

1. **Client sends request**: Includes token in `Authorization` header as `Bearer <token>`
2. **Middleware extracts token**: Gets token from header
3. **Verify token**: Decode and verify token signature using JWT_SECRET
4. **Check user status**: Verify user exists and is not soft-deleted
5. **Attach user data**: Add userId and role to request object
6. **Allow access**: Continue to route handler

```
Protected Route Flow:
Request with Token → Extract Token → Verify Token → Check User Status → Attach User Data → Route Handler
```

## Security Features

- **Password hashing**: Passwords are hashed using bcrypt before storage
- **Token expiry**: Tokens expire after 1 day for security
- **Soft-delete check**: Deleted users cannot access protected routes even with valid token
- **Token verification**: Every protected route verifies token signature

## Error Handling

- **401 Unauthorized**: Missing token, invalid token, or deleted account
- **409 Conflict**: Email already exists during signup
- **400 Bad Request**: Invalid credentials or missing required fields
