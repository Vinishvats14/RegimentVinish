import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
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
import ConfirmModal from '../components/ConfirmModal';

function TodoDashboard() {
  const { token, logout, user, handleAuthError } = useAuth();
  const navigate = useNavigate();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<Todo | null>(null);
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
      handleAuthError(err);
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
      toast.success('Todo created');
      setShowForm(false);
      fetchTodos();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create todo';
      setError(msg);
      toast.error(msg);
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
      toast.success(todo.completed ? 'Todo marked as incomplete' : 'Todo completed');
      fetchTodos();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update todo';
      setError(msg);
      toast.error(msg);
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
      toast.success('Todo updated');
      setEditingTodo(null);
      fetchTodos();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update todo';
      setError(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTodo = (todo: Todo) => {
    setTodoToDelete(todo);
  };

  const handleConfirmDelete = async () => {
    if (!token || !todoToDelete) return;

    try {
      setError('');
      await deleteTodo(token, todoToDelete.id);
      toast.success('Todo deleted');
      setTodoToDelete(null);
      fetchTodos();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete todo';
      setError(msg);
      toast.error(msg);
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
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Todo Dashboard</h1>
              <p className="text-gray-600 mt-1">Hello, <span className="font-semibold text-blue-600">{user?.name}</span></p>
            </div>
            <div className="flex flex-wrap gap-2">
              {user?.role === 'ADMIN' && (
                <button
                  onClick={() => navigate('/admin')}
                  className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 transition-colors"
                >
                  Admin Panel
                </button>
              )}
              <button
                onClick={() => navigate('/profile')}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                Profile
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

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
          <div className="bg-white shadow-sm border border-gray-100 rounded-lg p-4 mt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">
                  Page <span className="font-medium text-gray-900">{pagination.page}</span> of {pagination.totalPages}
                </span>
                <span className="text-gray-300">|</span>
                <div className="flex items-center gap-2">
                  <label htmlFor="limit" className="text-sm text-gray-500">Show:</label>
                  <select
                    id="limit"
                    value={pagination.limit}
                    onChange={(e) => handleLimitChange(Number(e.target.value))}
                    className="px-2 py-1 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  className="p-2 text-gray-400 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
                  title="Previous Page"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <div className="flex gap-1">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => handlePageChange(p)}
                      className={`w-8 h-8 text-sm font-medium rounded-md transition-colors ${
                        pagination.page === p
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.totalPages}
                  className="p-2 text-gray-400 hover:text-blue-600 disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
                  title="Next Page"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={!!todoToDelete}
        onClose={() => setTodoToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Todo"
        message={`Are you sure you want to delete "${todoToDelete?.title}"?`}
        confirmText="Delete"
        isDanger={true}
      />
    </div>
  );
}

export default TodoDashboard;
