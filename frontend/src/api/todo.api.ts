const API_BASE_URL = 'http://localhost:3000';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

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

export interface PaginatedTodosResponse {
  success: boolean;
  data: Todo[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface TodoResponse {
  success: boolean;
  message: string;
  data: Todo;
}

/**
 * Get authenticated request headers
 */
function getAuthHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

/**
 * Get todos with pagination
 */
export async function getTodos(
  token: string,
  page: number = 1,
  limit: number = 10
): Promise<PaginatedTodosResponse> {
  const response = await fetch(
    `${API_BASE_URL}/todos?page=${page}&limit=${limit}`,
    {
      method: 'GET',
      headers: getAuthHeaders(token),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to fetch todos');
  }

  return result;
}

/**
 * Get a single todo by ID
 */
export async function getTodoById(
  token: string,
  todoId: string
): Promise<TodoResponse> {
  const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to fetch todo');
  }

  return result;
}

/**
 * Create a new todo
 */
export async function createTodo(
  token: string,
  data: CreateTodoData
): Promise<TodoResponse> {
  const response = await fetch(`${API_BASE_URL}/todos`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to create todo');
  }

  return result;
}

/**
 * Update a todo
 */
export async function updateTodo(
  token: string,
  todoId: string,
  data: UpdateTodoData
): Promise<TodoResponse> {
  const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update todo');
  }

  return result;
}

/**
 * Delete a todo
 */
export async function deleteTodo(
  token: string,
  todoId: string
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || 'Failed to delete todo');
  }
}
