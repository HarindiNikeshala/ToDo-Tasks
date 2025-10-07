// API service for communicating with the backend
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3001/api/task";

// TypeScript interfaces matching the backend model
export interface Task {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
}

export interface UpdateTaskRequest {
  isCompleted: boolean;
}

// API Response interfaces
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface GetTasksResponse {
  success: boolean;
  message: string;
  tasks: Task[];
  count: number;
}

export interface CreateTaskResponse {
  success: boolean;
  message: string;
  task: Task;
}

export interface UpdateTaskResponse {
  success: boolean;
  message: string;
  task: Task;
}

// API Service class
class ApiService {
  private async makeRequest<T>(
    url: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          message: data.message || "Request failed",
          error: data.error || `HTTP ${response.status}`,
        };
      }

      return {
        success: true,
        message: data.message || "Request successful",
        data: data,
      };
    } catch (error) {
      console.error("API request failed:", error);
      return {
        success: false,
        message: "Network error occurred",
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  // Get all tasks
  async getTasks(): Promise<ApiResponse<Task[]>> {
    const response = await this.makeRequest<GetTasksResponse>(API_BASE_URL);

    if (response.success && response.data) {
      return {
        success: true,
        message: response.data.message,
        data: response.data.tasks,
      };
    }

    return {
      success: false,
      message: response.message,
      error: response.error,
    };
  }

  // Create a new task
  async createTask(taskData: CreateTaskRequest): Promise<ApiResponse<Task>> {
    const response = await this.makeRequest<CreateTaskResponse>(
      `${API_BASE_URL}/create`,
      {
        method: "POST",
        body: JSON.stringify(taskData),
      }
    );

    if (response.success && response.data) {
      return {
        success: true,
        message: response.data.message,
        data: response.data.task,
      };
    }

    return {
      success: false,
      message: response.message,
      error: response.error,
    };
  }

  // Update task completion status
  async updateTask(
    id: number,
    updateData: UpdateTaskRequest
  ): Promise<ApiResponse<Task>> {
    const response = await this.makeRequest<UpdateTaskResponse>(
      `${API_BASE_URL}/update/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(updateData),
      }
    );

    if (response.success && response.data) {
      return {
        success: true,
        message: response.data.message,
        data: response.data.task,
      };
    }

    return {
      success: false,
      message: response.message,
      error: response.error,
    };
  }
}

// Export a singleton instance
export const apiService = new ApiService();
