import React, { useState } from 'react';
import { CreateTaskRequest } from '../services/api';

interface TaskFormProps {
    onSubmit: (task: CreateTaskRequest) => Promise<void>;
    isSubmitting: boolean;
    error: string | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, isSubmitting, error }) => {
    const [newTask, setNewTask] = useState<CreateTaskRequest>({
        title: '',
        description: ''
    });
    const [titleError, setTitleError] = useState<string | null>(null);

    const MAX_TITLE_LENGTH = 250;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        if (name === 'title' && value.length > MAX_TITLE_LENGTH) {
            setTitleError(`Title must not exceed ${MAX_TITLE_LENGTH} characters.`);
            return;
        } else if (name === 'title') {
            setTitleError(null);
        }

        setNewTask(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!newTask.title.trim() || !newTask.description.trim()) {
            setTitleError('Please fill out both the title and description.');
            return;
        }

        if (newTask.title.trim().length > MAX_TITLE_LENGTH) {
            setTitleError(`Title must not exceed ${MAX_TITLE_LENGTH} characters.`);
            return; 
        }
        setTitleError(null);
        await onSubmit({
            title: newTask.title.trim(),
            description: newTask.description.trim()
        });
        if (!error) {
             setNewTask({ title: '', description: '' });
        }
    };

    const displayError = error || titleError;

    return (
        <div className="add-task-section">
            <h2>Add a New Task</h2>
            {displayError && <div className="error-message">{displayError}</div>}

            <form onSubmit={handleSubmit} className="task-form">
                <div className="form-group">
                    <label htmlFor="title">
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={newTask.title}
                        onChange={handleInputChange}
                        placeholder="Enter task title"
                        disabled={isSubmitting}
                        maxLength={MAX_TITLE_LENGTH} 
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={newTask.description}
                        onChange={handleInputChange}
                        placeholder="Enter task description"
                        rows={4}
                        disabled={isSubmitting}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="add-button"
                    disabled={isSubmitting || !!titleError}
                >
                    {isSubmitting ? 'Adding...' : 'Add Task'}
                </button>
            </form>
        </div>
    );
};

export default TaskForm;