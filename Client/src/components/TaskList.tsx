import React from 'react';
import { Task } from '../services/api';
import TaskCard from './TaskCard';

interface TaskListProps {
    tasks: Task[];
    loading: boolean;
    error: string | null;
    onTaskComplete: (id: number) => Promise<void>;
    onRetry: () => void;
}

const TaskList: React.FC<TaskListProps> = ({
    tasks,
    loading,
    error,
    onTaskComplete,
    onRetry
}) => {
    if (loading) {
        return (
            <div className="tasks-section">
                <h2>Recent Tasks</h2>
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading tasks...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="tasks-section">
            <h2>Recent Tasks</h2>
            <div className="tasks-list">
                {error ? (
                    <div className="error-state">
                        <div className="error-icon">⚠️</div>
                        <p>Unable to load tasks from database.</p>
                        <p className="error-detail">Please check your connection.</p>
                        <button
                            className="retry-button"
                            onClick={onRetry}
                        >
                            Try Again
                        </button>
                    </div>
                ) : tasks.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📝</div>
                        <h3>No tasks yet</h3>
                        <p>Add your first task to get started!</p>
                    </div>
                ) : (
                    <>
                        <div className="tasks-grid">
                            {tasks.map(task => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onComplete={onTaskComplete}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default TaskList;
