# Backend Folder Structure

This document explains the backend architecture and why the code is organized into modules.

## Overview

The backend follows a **modular architecture** where related functionality is grouped together. This makes the codebase maintainable, scalable, and easy to understand.

## Root Structure

```
backend/
├── src/
│   ├── app.ts              # Express app configuration
│   ├── server.ts           # Server entry point
│   ├── config/             # Configuration files (database, etc.)
│   ├── middlewares/        # Reusable middleware functions
│   ├── modules/            # Feature modules (auth, users, todos)
│   ├── utils/              # Utility functions (JWT, helpers)
│   └── errors/             # Custom error classes
├── tests/                  # Test files
└── package.json            # Dependencies and scripts
```

## Module Structure

Each module follows the same pattern for consistency:

```
modules/
├── auth/
│   ├── auth.controller.ts  # HTTP request handlers
│   ├── auth.service.ts     # Business logic
│   └── auth.routes.ts      # Route definitions
├── users/
│   ├── user.model.ts       # Database model
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.routes.ts
└── todos/
    ├── todo.model.ts
    ├── todos.controller.ts
    ├── todos.service.ts
    └── todos.routes.ts
```

## Separation of Concerns

### Controllers (`*.controller.ts`)

**Purpose**: Handle HTTP requests and responses

**Responsibilities**:
- Extract data from request (body, params, query)
- Validate input
- Call service functions
- Format and send responses
- Handle HTTP status codes

**Why separate**: Keeps HTTP logic isolated from business logic, making it easy to change API structure without affecting core functionality.

### Services (`*.service.ts`)

**Purpose**: Contain business logic

**Responsibilities**:
- Database operations
- Data validation
- Business rules
- Data transformation

**Why separate**: Business logic is independent of HTTP layer. Can be reused by controllers, background jobs, or other services.

### Routes (`*.routes.ts`)

**Purpose**: Define API endpoints

**Responsibilities**:
- Map URLs to controller functions
- Apply middleware (auth, validation)
- Organize related endpoints

**Why separate**: Centralizes route definitions, making it easy to see all endpoints for a feature.

### Models (`*.model.ts`)

**Purpose**: Define database schema

**Responsibilities**:
- Define data structure
- Set validation rules
- Define relationships

**Why separate**: Database schema is independent of business logic. Changes to model don't affect controllers or services.

## Shared Components

### Middlewares (`middlewares/`)

Reusable functions that run before route handlers:
- `auth.middleware.ts`: JWT authentication
- `role.middleware.ts`: Role-based authorization

**Why shared**: Used across multiple modules, so centralized location prevents duplication.

### Utils (`utils/`)

Helper functions used throughout the application:
- `jwt.ts`: JWT token generation and verification

**Why shared**: Common utilities needed by multiple modules.

### Config (`config/`)

Configuration and setup:
- `database.ts`: MongoDB connection

**Why separate**: Centralizes configuration, making it easy to manage environment-specific settings.

## Benefits of This Structure

### 1. **Maintainability**

- Easy to find code: Know exactly where to look for a feature
- Clear boundaries: Each file has a single responsibility
- Less coupling: Changes in one area don't break others

### 2. **Scalability**

- Easy to add features: Just create a new module following the pattern
- Team collaboration: Multiple developers can work on different modules
- Code reuse: Shared components prevent duplication

### 3. **Testability**

- Services can be tested independently (no HTTP layer needed)
- Controllers can be tested with mock services
- Clear separation makes unit testing straightforward

### 4. **Interview Readiness**

- Shows understanding of software architecture
- Demonstrates knowledge of design patterns (MVC-like)
- Indicates ability to organize code professionally

## Example: Adding a New Feature

To add a new feature (e.g., "notes"):

1. Create `modules/notes/` folder
2. Add `note.model.ts` for database schema
3. Add `notes.service.ts` for business logic
4. Add `notes.controller.ts` for HTTP handlers
5. Add `notes.routes.ts` for route definitions
6. Register routes in `app.ts`

This pattern ensures consistency and makes the codebase predictable.
