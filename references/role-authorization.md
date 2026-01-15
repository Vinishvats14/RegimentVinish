# Role-Based Authorization

This document explains how role-based access control (RBAC) works in the application.

## Overview

The application has two user roles:
- **USER**: Regular users with standard permissions
- **ADMIN**: Administrators with elevated permissions

Role-based authorization ensures users can only access routes appropriate for their role.

## Role Assignment

- New users are assigned the **USER** role by default
- **ADMIN** role must be assigned manually (typically through database)
- Roles are stored in the user model and included in JWT tokens

## How Role Authorization Works

### Step 1: Authentication First

Role-based middleware **must** be used after authentication middleware. The authentication middleware:
- Verifies the JWT token
- Attaches user data (userId, role) to the request object

### Step 2: Role Check

The role middleware:
1. **Reads user role**: Gets role from `req.user.role` (set by auth middleware)
2. **Checks allowed roles**: Compares user's role against list of allowed roles
3. **Allows or blocks**: 
   - If role matches → Continue to route handler
   - If role doesn't match → Return 403 Forbidden

```
Role Check Flow:
Authenticated Request → Read User Role → Compare with Allowed Roles → Allow/Block Access
```

## Middleware Usage

### Admin-Only Routes

Routes that only admins can access use the `adminOnly` middleware:

```
Route → authenticateToken → adminOnly → Route Handler
```

If a USER tries to access:
- Authentication passes (valid token)
- Role check fails (USER not in [ADMIN])
- Returns 403 Forbidden

### Custom Role Requirements

The `requireRole()` function can accept multiple roles:

```
requireRole([USER, ADMIN])  // Allows both USER and ADMIN
requireRole([ADMIN])         // Allows only ADMIN
```

## Example Scenarios

### Scenario 1: User Accessing Admin Route

1. User has valid JWT token with role = "USER"
2. Authentication middleware passes
3. Role middleware checks: Is "USER" in [ADMIN]? → No
4. Returns 403 Forbidden

### Scenario 2: Admin Accessing Admin Route

1. Admin has valid JWT token with role = "ADMIN"
2. Authentication middleware passes
3. Role middleware checks: Is "ADMIN" in [ADMIN]? → Yes
4. Access granted, continues to route handler

## Status Codes

- **401 Unauthorized**: User not authenticated (no token or invalid token)
- **403 Forbidden**: User authenticated but role doesn't have permission

## Security Notes

- Role is stored in JWT token, so it cannot be changed without re-authentication
- Role check happens on every request to admin routes
- Even if someone modifies the token, signature verification will fail
