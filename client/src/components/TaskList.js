import React from 'react';

/**
 * TaskList Component
 * 
 * Displays a list of tasks with options to mark as complete/incomplete and delete.
 * Features:
 * - Visual distinction between completed and pending tasks
 * - Toggle completion status with checkboxes
 * - Delete functionality with confirmation
 * - Empty state when no tasks exist
 * - Loading state support
 */
const TaskList = ({ tasks, onToggleComplete, onDeleteTask, isLoading }) => {
  /**
   * Handle task completion toggle
   * @param {number} taskId - ID of the task to toggle
   * @param {boolean} currentStatus - Current completion status
   */
  const handleToggleComplete = (taskId, currentStatus) => {
    onToggleComplete(taskId, !currentStatus);
  };

  /**
   * Handle task deletion with confirmation
   * @param {number} taskId - ID of the task to delete
   * @param {string} taskTitle - Title of the task for confirmation dialog
   */
  const handleDelete = (taskId, taskTitle) => {
    if (window.confirm(`Are you sure you want to delete "${taskTitle}"?`)) {
      onDeleteTask(taskId);
    }
  };

  /**
   * Format date for display
   * @param {string} dateString - ISO date string
   * @returns {string} Formatted date string
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Tasks</h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-3 text-gray-600">Loading tasks...</span>
        </div>
      </div>
    );
  }

  // Show empty state when no tasks exist
  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Tasks</h2>
        <div className="text-center py-8">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
          <p className="text-gray-500">Add your first task using the form above to get started!</p>
        </div>
      </div>
    );
  }

  // Render task list
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Your Tasks ({tasks.length})
      </h2>
      
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-card ${task.completed ? 'task-completed' : 'task-pending'}`}
          >
            <div className="flex items-start space-x-3">
              {/* Completion Checkbox */}
              <div className="flex-shrink-0 pt-1">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleComplete(task.id, task.completed)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
              </div>
              
              {/* Task Content */}
              <div className="flex-1 min-w-0">
                <h3 className={`text-lg font-medium ${
                  task.completed 
                    ? 'text-gray-500 line-through' 
                    : 'text-gray-900'
                }`}>
                  {task.title}
                </h3>
                
                {task.description && (
                  <p className={`mt-1 text-sm ${
                    task.completed 
                      ? 'text-gray-400 line-through' 
                      : 'text-gray-600'
                  }`}>
                    {task.description}
                  </p>
                )}
                
                <p className="mt-2 text-xs text-gray-400">
                  Created: {formatDate(task.created_at)}
                </p>
              </div>
              
              {/* Action Buttons */}
              <div className="flex-shrink-0 flex space-x-2">
                <button
                  onClick={() => handleDelete(task.id, task.title)}
                  className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors duration-200"
                  title="Delete task"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;