import { useForm } from 'react-hook-form';
import { Todo, CreateTodoData, UpdateTodoData } from '../api/todo.api';

interface TodoFormProps {
  todo?: Todo;
  onSubmit: (data: CreateTodoData | UpdateTodoData) => Promise<void>;
  onCancel?: () => void;
  isLoading?: boolean;
}

interface TodoFormData {
  title: string;
  description: string;
  completed: boolean;
}

function TodoForm({ todo, onSubmit, onCancel, isLoading = false }: TodoFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TodoFormData>({
    defaultValues: {
      title: todo?.title || '',
      description: todo?.description || '',
      completed: todo?.completed || false,
    },
  });

  const handleFormSubmit = async (data: TodoFormData) => {
    await onSubmit({
      title: data.title,
      description: data.description || undefined,
      completed: data.completed,
    });
    if (!todo) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Title *
        </label>
        <input
          {...register('title', { required: 'Title is required' })}
          type="text"
          id="title"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter todo title"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          {...register('description')}
          id="description"
          rows={3}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter todo description (optional)"
        />
      </div>

      <div className="flex items-center">
        <input
          {...register('completed')}
          type="checkbox"
          id="completed"
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label htmlFor="completed" className="ml-2 block text-sm text-gray-900">
          Completed
        </label>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Saving...' : todo ? 'Update Todo' : 'Create Todo'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TodoForm;
