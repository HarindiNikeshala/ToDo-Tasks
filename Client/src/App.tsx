import React from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Notification from './components/Notification';
import { useTasks } from './hooks/useTasks';

function App() {
  const {
    tasks,
    loading,
    error,
    submitting,
    successMessage,
    createTask,
    completeTask,
    fetchTasks,
    clearError,
    clearSuccess
  } = useTasks();

  return (
    <div className="App">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>Stay organized with your daily tasks</p>
      </header>

      <main className="container">
        <TaskForm
          onSubmit={createTask}
          isSubmitting={submitting}
          error={error}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          error={error}
          onTaskComplete={completeTask}
          onRetry={fetchTasks}
        />
      </main>

      {/* Success Notification */}
      <Notification
        message={successMessage || ''}
        type="success"
        isVisible={!!successMessage}
        onClose={clearSuccess}
        duration={4000}
      />

      {/* Error Notification */}
      <Notification
        message={error || ''}
        type="error"
        isVisible={!!error}
        onClose={clearError}
        duration={5000}
      />
    </div>
  );
}

export default App;
