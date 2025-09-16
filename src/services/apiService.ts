interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category?: string;
}

interface AnalysisResult {
  currentRunway: number;
  monthlyBurnRate: number;
  spendingCategories: {
    category: string;
    amount: number;
    percentage: number;
  }[];
  predictions: {
    nextMonthSpending: number;
    runwayInMonths: number;
    recommendedActions: string[];
  };
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  metadata?: any;
}


class ApiError extends Error {
  code: string;
  status: number;

  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  }

  private getAuthHeaders(): Record<string, string> {
    const token = localStorage.getItem('runway_auth_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async fetchWithErrorHandling<T>(
    url: string,
    options?: RequestInit
  ): Promise<T> {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders(),
          ...options?.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(
          data.error || 'An error occurred',
          data.code || 'UNKNOWN_ERROR',
          response.status
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      // Network or other errors
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new ApiError(
          'Unable to connect to server. Please check your internet connection.',
          'NETWORK_ERROR',
          0
        );
      }

      throw new ApiError(
        'An unexpected error occurred. Please try again.',
        'UNKNOWN_ERROR',
        500
      );
    }
  }

  async uploadCSV(file: File): Promise<Transaction[]> {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${this.baseUrl}/upload/csv`, {
        method: 'POST',
        headers: {
          ...this.getAuthHeaders(),
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(
          data.error || 'Failed to upload CSV',
          data.code || 'UPLOAD_FAILED',
          response.status
        );
      }

      return data.data.transactions;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      // Network or file-related errors
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new ApiError(
          'Unable to connect to server. Please check your internet connection.',
          'NETWORK_ERROR',
          0
        );
      }

      throw new ApiError(
        'Failed to upload file. Please try again.',
        'UPLOAD_ERROR',
        500
      );
    }
  }

  async getAnalysis(transactions: Transaction[]): Promise<AnalysisResult> {
    if (!transactions || transactions.length === 0) {
      throw new ApiError(
        'No transactions provided for analysis',
        'INVALID_INPUT',
        400
      );
    }

    const response = await this.fetchWithErrorHandling<ApiResponse<AnalysisResult>>(
      `${this.baseUrl}/analysis/transactions`,
      {
        method: 'POST',
        body: JSON.stringify({ transactions }),
      }
    );

    return response.data;
  }

  async getTransactions(): Promise<Transaction[]> {
    const response = await this.fetchWithErrorHandling<ApiResponse<Transaction[]>>(
      `${this.baseUrl}/transactions`
    );

    return response.data;
  }

  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const response = await this.fetchWithErrorHandling<{
      status: string;
      timestamp: string;
    }>(`${this.baseUrl}/health`);

    return response;
  }

  async analysisHealthCheck(): Promise<{
    status: string;
    apiKeyConfigured: boolean;
    timestamp: string;
  }> {
    const response = await this.fetchWithErrorHandling<{
      status: string;
      apiKeyConfigured: boolean;
      timestamp: string;
    }>(`${this.baseUrl}/analysis/health`);

    return response;
  }
}

// Create a singleton instance
const apiService = new ApiService();

// Export individual functions for easier use
export const uploadCSV = (file: File) => apiService.uploadCSV(file);
export const getAnalysis = (transactions: Transaction[]) => 
  apiService.getAnalysis(transactions);
export const getTransactions = () => apiService.getTransactions();
export const healthCheck = () => apiService.healthCheck();
export const analysisHealthCheck = () => apiService.analysisHealthCheck();

// Export types and service instance
export type { Transaction, AnalysisResult };
export { ApiError };
export default apiService;