const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse JSON request bodies

// Initialize SQLite database
const dbPath = path.join(__dirname, 'tasks.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Create tasks table if it doesn't exist
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
    if (err) {
      console.error('Error creating table:', err.message);
    } else {
      console.log('Tasks table ready');
    }
  });
});

// API Routes

// GET /tasks - Retrieve all tasks
app.get('/tasks', (req, res) => {
  const sql = 'SELECT * FROM tasks ORDER BY created_at DESC';
  
  db.all(sql, [], (err, rows) => {
    if (err) {
      console.error('Error fetching tasks:', err.message);
      res.status(500).json({ error: 'Failed to fetch tasks' });
    } else {
      // Convert boolean values from SQLite (0/1) to JavaScript booleans
      const tasks = rows.map(row => ({
        ...row,
        completed: Boolean(row.completed)
      }));
      res.json(tasks);
    }
  });
});

// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
  const { title, description } = req.body;
  
  // Validate required fields
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  
  const sql = 'INSERT INTO tasks (title, description) VALUES (?, ?)';
  const params = [title.trim(), description ? description.trim() : ''];
  
  db.run(sql, params, function(err) {
    if (err) {
      console.error('Error creating task:', err.message);
      res.status(500).json({ error: 'Failed to create task' });
    } else {
      // Return the newly created task
      const newTask = {
        id: this.lastID,
        title: title.trim(),
        description: description ? description.trim() : '',
        completed: false,
        created_at: new Date().toISOString()
      };
      res.status(201).json(newTask);
    }
  });
});

// PUT /tasks/:id - Update task completion status
app.put('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const { completed } = req.body;
  
  // Validate task ID
  if (isNaN(taskId)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }
  
  // Validate completed field
  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Completed field must be a boolean' });
  }
  
  const sql = 'UPDATE tasks SET completed = ? WHERE id = ?';
  const params = [completed ? 1 : 0, taskId];
  
  db.run(sql, params, function(err) {
    if (err) {
      console.error('Error updating task:', err.message);
      res.status(500).json({ error: 'Failed to update task' });
    } else if (this.changes === 0) {
      res.status(404).json({ error: 'Task not found' });
    } else {
      res.json({ message: 'Task updated successfully' });
    }
  });
});

// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  
  // Validate task ID
  if (isNaN(taskId)) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }
  
  const sql = 'DELETE FROM tasks WHERE id = ?';
  
  db.run(sql, [taskId], function(err) {
    if (err) {
      console.error('Error deleting task:', err.message);
      res.status(500).json({ error: 'Failed to delete task' });
    } else if (this.changes === 0) {
      res.status(404).json({ error: 'Task not found' });
    } else {
      res.json({ message: 'Task deleted successfully' });
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});