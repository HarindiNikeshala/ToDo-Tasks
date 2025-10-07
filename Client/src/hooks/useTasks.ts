import { useState, useEffect, useCallback } from 'react';
import { apiService, Task, CreateTaskRequest } from '../services/api';

interface UseTasksReturn {
    tasks: Task[];
    loading: boolean;
    error: string | null;
    submitting: boolean;
    successMessage: string | null;
    fetchTasks: () => Promise<void>;
    createTask: (taskData: CreateTaskRequest) => Promise<void>;
    completeTask: (id: number) => Promise<void>;
    clearError: () => void;
    clearSuccess: () => void;
}

export const useTasks = (): UseTasksReturn => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await apiService.getTasks();

            if (response.success && response.data) {
                setTasks(response.data);
            } else {
                setError(response.error || 'Failed to fetch tasks from database');
                setTasks([]);
            }
        } catch (err) {
            setError('Network error occurred. Please check if the backend server is running.');
            console.error('Error fetching tasks:', err);
            setTasks([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const createTask = useCallback(async (taskData: CreateTaskRequest) => {
        // Clear any previous errors first
        setError(null);
        setSuccessMessage(null);

        // Validate required fields
        if (!taskData.title.trim() || !taskData.description.trim()) {
            setError('Please fill out all fields (title and description)');
            return;
        }

        try {
            setSubmitting(true);

            const response = await apiService.createTask({
                title: taskData.title.trim(),
                description: taskData.description.trim()
            });

            if (response.success && response.data) {
                fetchTasks();
                setSuccessMessage(`Task added successfully!`);
            } else {
                setError(response.error || 'Failed to create task');
            }
        } catch (err) {
            setError('Network error occurred while creating task');
            console.error('Error creating task:', err);
        } finally {
            setSubmitting(false);
        }
    }, []);

    const completeTask = useCallback(async (id: number) => {

        try {
            setError(null);
            setSuccessMessage(null);

            const response = await apiService.updateTask(id, {
                isCompleted: true
            });

            if (response.success && response.data) {
                setTasks(prev => prev.filter(task => task.id !== id));
                setSuccessMessage(`Task completed successfully!`);
                fetchTasks();
            } else {
                setError(response.error || 'Failed to complete task');
            }
        } catch (err) {
            setError('Network error occurred while completing task');
            console.error('Error completing task:', err);
        }
    }, [tasks]);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    const clearSuccess = useCallback(() => {
        setSuccessMessage(null);
    }, []);

    // Fetch tasks on component mount
    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);


    return {
        tasks,
        loading,
        error,
        submitting,
        successMessage,
        fetchTasks,
        createTask,
        completeTask,
        clearError,
        clearSuccess
    };
};
