import axios from 'axios';

// Base URL for the API - points to our Express server
const API_BASE_URL = 'http://localhost:5000';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions for task management

/**
 * Fetch all tasks from the server
 * @returns {Promise} Promise that resolves to array of tasks
 */
export const fetchTasks = async () => {
  try {
    const response = await api.get('/tasks');
    return response.data;
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw new Error('Failed to fetch tasks');
  }
};

/**
 * Create a new task
 * @param {Object} taskData - Task data containing title and description
 * @param {string} taskData.title - Task title (required)
 * @param {string} taskData.description - Task description (optional)
 * @returns {Promise} Promise that resolves to the created task
 */
export const createTask = async (taskData) => {
  try {
    const response = await api.post('/tasks', taskData);
    return response.data;
  } catch (error) {
    console.error('Error creating task:', error);
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Failed to create task');
  }
};

/**
 * Update task completion status
 * @param {number} taskId - ID of the task to update
 * @param {boolean} completed - New completion status
 * @returns {Promise} Promise that resolves to success message
 */
export const updateTaskCompletion = async (taskId, completed) => {
  try {
    const response = await api.put(`/tasks/${taskId}`, { completed });
    return response.data;
  } catch (error) {
    console.error('Error updating task:', error);
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Failed to update task');
  }
};

/**
 * Delete a task
 * @param {number} taskId - ID of the task to delete
 * @returns {Promise} Promise that resolves to success message
 */
export const deleteTask = async (taskId) => {
  try {
    const response = await api.delete(`/tasks/${taskId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting task:', error);
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw new Error('Failed to delete task');
  }
};

export default api;