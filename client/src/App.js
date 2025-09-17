import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { fetchTasks, createTask, updateTaskCompletion, deleteTask } from './services/api';

/**
 * Main App Component
 * 
 * The root component that manages the application state and coordinates
 * between the TaskForm and TaskList components.
 * 
 * Features:
 * - Task state management
 * - API integration for CRUD operations
 * - Loading states
 * - Error handling
 * - Real-time updates
 */
function App() {
  // State for tasks list
  const [tasks, setTasks] = useState([]);
  
  // State for loading indicators
  const [isLoading, setIsLoading] = useState(false);
  const [isAddingTask, setIsAddingTask] = useState(false);
  
  // State for error handling
  const [error, setError] = useState('');

  /**
   * Fetch all tasks from the server
   * Called on component mount and after certain operations
   */
  const loadTasks = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const tasksData = await fetchTasks();
      setTasks(tasksData);
    } catch (err) {
      setError('Failed to load tasks. Please check if the server is running.');
      console.error('Error loading tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Add a new task to the server and update local state
   * @param {Object} taskData - Task data containing title and description
   */
  const handleAddTask = async (taskData) => {
    setIsAddingTask(true);
    setError('');
    
    try {
      const newTask = await createTask(taskData);
      // Add the new task to the beginning of the list
      setTasks(prevTasks => [newTask, ...prevTasks]);
    } catch (err) {
      setError(err.message || 'Failed to add task');
      throw err; // Re-throw to let TaskForm handle the error
    } finally {
      setIsAddingTask(false);
    }
  };

  /**
   * Toggle task completion status
   * @param {number} taskId - ID of the task to update
   * @param {boolean} completed - New completion status
   */
  const handleToggleComplete = async (taskId, completed) => {
    setError('');
    
    try {
      await updateTaskCompletion(taskId, completed);
      
      // Update local state optimistically
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === taskId ? { ...task, completed } : task
        )
      );
    } catch (err) {
      setError(err.message || 'Failed to update task');
      // Reload tasks to ensure consistency
      loadTasks();
    }
  };

  /**
   * Delete a task from the server and update local state
   * @param {number} taskId - ID of the task to delete
   */
  const handleDeleteTask = async (taskId) => {
    setError('');
    
    try {
      await deleteTask(taskId);
      
      // Remove task from local state
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    } catch (err) {
      setError(err.message || 'Failed to delete task');
      // Reload tasks to ensure consistency
      loadTasks();
    }
  };

  /**
   * Load tasks when component mounts
   */
  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            📚 Student Task Tracker
          </h1>
          <p className="mt-2 text-gray-600">
            Organize your academic tasks and stay on top of your studies
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
                <div className="mt-4">
                  <button
                    onClick={loadTasks}
                    className="text-sm bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1 rounded-md transition-colors duration-200"
                  >
                    Retry
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Task Form */}
        <TaskForm 
          onTaskAdded={handleAddTask} 
          isLoading={isAddingTask}
        />

        {/* Task List */}
        <TaskList
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
          isLoading={isLoading}
        />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="text-center text-gray-500 text-sm">
            <p>Student Task Tracker - Built with React, Express, and SQLite</p>
            <p className="mt-1">
              Keep track of your academic tasks and boost your productivity! 🚀
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;