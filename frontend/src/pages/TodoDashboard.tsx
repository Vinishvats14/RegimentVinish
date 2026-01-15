import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  Todo,
  CreateTodoData,
  UpdateTodoData,
} from '../api/todo.api';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';

function TodoDashboard() {
  const { token, logout, user } = useAuth();
  const navigate = useNavigate();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTodos();
  }, [token, pagination.page, pagination.limit]);

  const fetchTodos = async () => {
    if (!token) return;

    try {
      setIsLoading(true);
      setError('');
      const response = await getTodos(token, pagination.page, pagination.limit);
      setTodos(response.data);
      setPagination((prev) => ({
        ...prev,
        total: response.pagination.total,
        totalPages: response.pagination.totalPages,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch todos');
      if (err instanceof Error && err.message.includes('401')) {
        logout();
        navigate('/login');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTodo = async (data: CreateTodoData) => {
    if (!token) return;

    try {
      setIsSubmitting(true);
      setError('');
      await createTodo(token, data);
      setShowForm(false);
      fetchTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create todo');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleComplete = async (todo: Todo) => {
    if (!token) return;

    try {
      setError('');
      const updateData: UpdateTodoData = {
        completed: !todo.completed,
      };
      await updateTodo(token, todo.id, updateData);
      fetchTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
    }
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setShowForm(false);
  };

  const handleUpdateTodo = async (data: UpdateTodoData) => {
    if (!token || !editingTodo) return;

    try {
      setIsSubmitting(true);
      setError('');
      await updateTodo(token, editingTodo.id, data);
      setEditingTodo(null);
      fetchTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTodo = async (todoId: string) => {
    if (!token) return;

    if (!window.confirm('Are you sure you want to delete this todo?')) {
      return;
    }

    try {
      setError('');
      await deleteTodo(token, todoId);
      fetchTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete todo');
    }
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, page: newPage }));
    }
  };

  const handleLimitChange = (newLimit: number) => {
    setPagination((prev) => ({ ...prev, limit: newLimit, page: 1 }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Todo Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome, {user?.name}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => navigate('/profile')}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Profile
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Create Todo Form */}
        {showForm && !editingTodo && (
          <div className="bg-white shadow-md rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create New Todo</h2>
            <TodoForm
              onSubmit={handleCreateTodo}
              onCancel={() => setShowForm(false)}
              isLoading={isSubmitting}
            />
          </div>
        )}

        {/* Edit Todo Form */}
        {editingTodo && (
          <div className="bg-white shadow-md rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Edit Todo</h2>
            <TodoForm
              todo={editingTodo}
              onSubmit={handleUpdateTodo}
              onCancel={handleCancelEdit}
              isLoading={isSubmitting}
            />
          </div>
        )}

        {/* Todo List */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">My Todos</h2>
            {!showForm && !editingTodo && (
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                + New Todo
              </button>
            )}
          </div>
          <TodoList
            todos={todos}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEditTodo}
            onDelete={handleDeleteTodo}
            isLoading={isLoading}
          />
        </div>

        {/* Pagination Controls */}
        {pagination.totalPages > 0 && (
          <div className="bg-white shadow-md rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-700">
                  Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                </span>
                <select
                  value={pagination.limit}
                  onChange={(e) => handleLimitChange(Number(e.target.value))}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm"
                >
                  <option value={5}>5 per page</option>
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                  <option value={50}>50 per page</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.totalPages}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoDashboard;
