import React from 'react';
import { Task } from '../services/api';

interface TaskCardProps {
    task: Task;
    onComplete: (id: number) => Promise<void>;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onComplete }) => {
    const handleComplete = async () => {
        await onComplete(task.id);
    };

    return (
        <div className="task-card">
            <div className="task-content">
                <h3 className="task-title">{task.title}</h3>
                <p className="task-description">{task.description}</p>
                <div className="task-meta">
                    <span className="task-date">
                        Created: {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>

            <div className="task-actions">
                <button
                    className="done-button"
                    onClick={handleComplete}
                    aria-label={`Mark task "${task.title}" as completed`}
                >
                    Done
                </button>
            </div>
        </div>
    );
};

export default TaskCard;
