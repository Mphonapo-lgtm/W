# Student Task Tracker

A full-stack web application for students to manage their academic tasks efficiently. Built with Node.js, Express, SQLite, React, and Tailwind CSS.

## Features

- ✅ **Add Tasks**: Create new tasks with title and description
- 📋 **View Tasks**: Display all tasks in an organized list
- ✔️ **Mark Complete**: Toggle task completion status
- 🗑️ **Delete Tasks**: Remove tasks you no longer need
- 📱 **Responsive Design**: Works on desktop and mobile devices
- ⚡ **Real-time Updates**: Changes reflect immediately in the UI

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite** - Lightweight database
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - User interface library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

## Project Structure

```
student-task-tracker/
├── server/                 # Backend Express server
│   ├── package.json       # Server dependencies
│   ├── server.js          # Main server file
│   └── tasks.db           # SQLite database (created automatically)
├── client/                # Frontend React app
│   ├── public/            # Static files
│   ├── src/               # React source code
│   │   ├── components/    # React components
│   │   ├── services/      # API service functions
│   │   ├── App.js         # Main App component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles with Tailwind
│   ├── package.json       # Client dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   └── postcss.config.js  # PostCSS configuration
└── README.md              # This file
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update task completion status |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/health` | Server health check |

## Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### 1. Clone or Download the Project
```bash
# If using git
git clone <repository-url>
cd student-task-tracker

# Or download and extract the project files
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

## Running the Application

### Start the Backend Server (Terminal 1)
```bash
cd server
npm start
```
The server will start on **http://localhost:5000**

For development with auto-restart:
```bash
npm run dev
```

### Start the Frontend Development Server (Terminal 2)
```bash
cd client
npm start
```
The React app will start on **http://localhost:3000** and automatically open in your browser.

## Usage

1. **Open the Application**: Navigate to http://localhost:3000 in your web browser
2. **Add a Task**: Use the "Add New Task" form to create tasks with titles and descriptions
3. **View Tasks**: All your tasks will be displayed in the task list below the form
4. **Mark Complete**: Click the checkbox next to any task to mark it as completed
5. **Delete Tasks**: Click the trash icon to delete tasks you no longer need

## Database Schema

The SQLite database contains a single `tasks` table with the following structure:

```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Development

### Backend Development
- The server uses Express.js with SQLite for data persistence
- API routes are defined in `server/server.js`
- The database file (`tasks.db`) is created automatically on first run
- CORS is enabled to allow frontend communication

### Frontend Development
- Built with React using functional components and hooks
- Styled with Tailwind CSS for responsive design
- API calls are handled through the `services/api.js` module
- Components are organized in the `components/` directory

### Key Components
- **App.js**: Main application component managing state and API calls
- **TaskForm.js**: Form component for adding new tasks
- **TaskList.js**: Component for displaying and managing existing tasks
- **api.js**: Service module for all API interactions

## Troubleshooting

### Common Issues

1. **Server won't start**
   - Make sure you're in the `server/` directory
   - Check that all dependencies are installed: `npm install`
   - Ensure port 5000 is not in use by another application

2. **Frontend won't start**
   - Make sure you're in the `client/` directory
   - Check that all dependencies are installed: `npm install`
   - Ensure port 3000 is not in use by another application

3. **API calls failing**
   - Verify the backend server is running on port 5000
   - Check the browser console for error messages
   - Ensure both servers are running simultaneously

4. **Database issues**
   - The SQLite database file is created automatically
   - If you need to reset the database, delete `server/tasks.db` and restart the server

### Port Configuration
- Backend: Port 5000 (configurable via PORT environment variable)
- Frontend: Port 3000 (React default, configurable via .env file)

## Production Deployment

For production deployment:

1. **Build the React app**:
   ```bash
   cd client
   npm run build
   ```

2. **Serve the built files** from the `client/build/` directory
3. **Configure environment variables** for production database and ports
4. **Use a process manager** like PM2 for the Node.js server

## License

MIT License - feel free to use this project for educational purposes or as a starting point for your own applications.

## Contributing

This is a learning project, but suggestions and improvements are welcome! Feel free to:
- Add new features
- Improve the UI/UX
- Optimize performance
- Add tests
- Improve documentation