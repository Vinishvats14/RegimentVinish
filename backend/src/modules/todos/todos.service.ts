import { Todo, ITodo } from './todo.model';
import { Types } from 'mongoose';

export interface CreateTodoData {
  title: string;
  description?: string;
  completed?: boolean;
}

export interface UpdateTodoData {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface TodoResponse {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Create a new todo for a user
 * @param userId - User ID
 * @param todoData - Todo data
 * @returns Created todo
 */
export async function createTodo(
  userId: string,
  todoData: CreateTodoData
): Promise<TodoResponse> {
  const todo = await Todo.create({
    ...todoData,
    userId: new Types.ObjectId(userId),
  });

  return {
    id: todo._id.toString(),
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    userId: todo.userId.toString(),
    createdAt: todo.createdAt,
    updatedAt: todo.updatedAt,
  };
}

/**
 * Get todos for a user with pagination
 * @param userId - User ID
 * @param page - Page number (default: 1)
 * @param limit - Items per page (default: 10)
 * @returns Paginated todos
 */
export async function getTodos(
  userId: string,
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResponse<TodoResponse>> {
  const skip = (page - 1) * limit;

  // Build query to get todos for the user
  const query = { userId: new Types.ObjectId(userId) };

  // Get total count and todos in parallel
  const [total, todos] = await Promise.all([
    Todo.countDocuments(query),
    Todo.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec(),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    data: todos.map(todo => ({
      id: todo._id.toString(),
      title: todo.title,
      description: todo.description,
      completed: todo.completed,
      userId: todo.userId.toString(),
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    })),
    total,
    page,
    limit,
    totalPages,
  };
}

/**
 * Get a single todo by ID (ensures it belongs to the user)
 * @param todoId - Todo ID
 * @param userId - User ID
 * @returns Todo data
 * @throws Error if todo not found or doesn't belong to user
 */
export async function getTodoById(
  todoId: string,
  userId: string
): Promise<TodoResponse> {
  const todo = await Todo.findOne({
    _id: new Types.ObjectId(todoId),
    userId: new Types.ObjectId(userId),
  });

  if (!todo) {
    throw new Error('Todo not found');
  }

  return {
    id: todo._id.toString(),
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    userId: todo.userId.toString(),
    createdAt: todo.createdAt,
    updatedAt: todo.updatedAt,
  };
}

/**
 * Update a todo (ensures it belongs to the user)
 * @param todoId - Todo ID
 * @param userId - User ID
 * @param updateData - Data to update
 * @returns Updated todo
 * @throws Error if todo not found or doesn't belong to user
 */
export async function updateTodo(
  todoId: string,
  userId: string,
  updateData: UpdateTodoData
): Promise<TodoResponse> {
  const todo = await Todo.findOneAndUpdate(
    {
      _id: new Types.ObjectId(todoId),
      userId: new Types.ObjectId(userId),
    },
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!todo) {
    throw new Error('Todo not found');
  }

  return {
    id: todo._id.toString(),
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    userId: todo.userId.toString(),
    createdAt: todo.createdAt,
    updatedAt: todo.updatedAt,
  };
}

/**
 * Delete a todo (ensures it belongs to the user)
 * @param todoId - Todo ID
 * @param userId - User ID
 * @throws Error if todo not found or doesn't belong to user
 */
export async function deleteTodo(
  todoId: string,
  userId: string
): Promise<void> {
  const result = await Todo.findOneAndDelete({
    _id: new Types.ObjectId(todoId),
    userId: new Types.ObjectId(userId),
  });

  if (!result) {
    throw new Error('Todo not found');
  }
}
