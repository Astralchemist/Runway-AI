import { ApiError } from '../services/apiService';

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
  errorCode: string | null;
}

export const createInitialLoadingState = (): LoadingState => ({
  isLoading: false,
  error: null,
  errorCode: null,
});

export const createLoadingState = (): LoadingState => ({
  isLoading: true,
  error: null,
  errorCode: null,
});

export const createErrorState = (error: unknown): LoadingState => {
  let errorMessage = 'An unexpected error occurred';
  let errorCode = 'UNKNOWN_ERROR';

  if (error instanceof ApiError) {
    errorMessage = error.message;
    errorCode = error.code;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return {
    isLoading: false,
    error: errorMessage,
    errorCode,
  };
};

export const createSuccessState = (): LoadingState => ({
  isLoading: false,
  error: null,
  errorCode: null,
});

// Helper function to handle async operations with loading states
export async function withLoadingState<T>(
  operation: () => Promise<T>,
  setLoadingState: (state: LoadingState) => void
): Promise<T | null> {
  setLoadingState(createLoadingState());

  try {
    const result = await operation();
    setLoadingState(createSuccessState());
    return result;
  } catch (error) {
    setLoadingState(createErrorState(error));
    return null;
  }
}

// File validation utilities
export const validateCSVFile = (file: File): { valid: boolean; error?: string } => {
  // Check file type
  if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
    return { valid: false, error: 'Please select a CSV file' };
  }

  // Check file size (10MB limit)
  const maxSizeInMB = 10;
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  if (file.size > maxSizeInBytes) {
    return { valid: false, error: `File size must be less than ${maxSizeInMB}MB` };
  }

  return { valid: true };
};

// Retry mechanism for failed requests
export async function retryOperation<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('Unknown error');
      
      // Don't retry on client errors (4xx) except for rate limiting
      if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
        if (error.code !== 'RATE_LIMIT_EXCEEDED') {
          throw error;
        }
      }

      if (attempt < maxRetries) {
        await new Promise(resolve => setTimeout(resolve, delay * attempt));
      }
    }
  }

  throw lastError!;
}

// Format error messages for user display
export const formatErrorForUser = (error: unknown): string => {
  if (error instanceof ApiError) {
    switch (error.code) {
      case 'NETWORK_ERROR':
        return 'Connection failed. Please check your internet and try again.';
      case 'RATE_LIMIT_EXCEEDED':
        return 'Too many requests. Please wait a moment before trying again.';
      case 'INVALID_TRANSACTION_DATA':
        return 'Invalid CSV format. Please ensure your file has the correct structure.';
      case 'INSUFFICIENT_DATA':
        return 'Not enough data for analysis. Please provide at least 5 transactions.';
      case 'API_CONFIG_ERROR':
        return 'Service temporarily unavailable. Please contact support if this persists.';
      default:
        return error.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
};

// Convert bytes to human readable format
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};