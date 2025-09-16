import { useState, useCallback } from 'react';
import { ApiError } from '../services/apiService';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  errorCode: string | null;
}

interface UseApiReturn<T, P extends any[]> extends UseApiState<T> {
  execute: (...params: P) => Promise<T>;
  reset: () => void;
}

export function useApi<T, P extends any[]>(
  apiFunction: (...params: P) => Promise<T>
): UseApiReturn<T, P> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
    errorCode: null,
  });

  const execute = useCallback(
    async (...params: P): Promise<T> => {
      setState({
        data: null,
        loading: true,
        error: null,
        errorCode: null,
      });

      try {
        const result = await apiFunction(...params);
        setState({
          data: result,
          loading: false,
          error: null,
          errorCode: null,
        });
        return result;
      } catch (error) {
        let errorMessage = 'An unexpected error occurred';
        let errorCode = 'UNKNOWN_ERROR';

        if (error instanceof ApiError) {
          errorMessage = error.message;
          errorCode = error.code;
        } else if (error instanceof Error) {
          errorMessage = error.message;
        }

        setState({
          data: null,
          loading: false,
          error: errorMessage,
          errorCode,
        });

        throw error;
      }
    },
    [apiFunction]
  );

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
      errorCode: null,
    });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
}

// Specialized hooks for common API operations
export function useUploadCSV() {
  const { uploadCSV } = require('../services/apiService');
  return useApi(uploadCSV);
}

export function useGetAnalysis() {
  const { getAnalysis } = require('../services/apiService');
  return useApi(getAnalysis);
}

export function useGetTransactions() {
  const { getTransactions } = require('../services/apiService');
  return useApi(getTransactions);
}

// Error message helper
export function getErrorMessage(errorCode: string | null): string {
  const errorMessages: { [key: string]: string } = {
    NETWORK_ERROR: 'Unable to connect to the server. Please check your internet connection.',
    INVALID_INPUT: 'Invalid input provided. Please check your data and try again.',
    INVALID_TRANSACTION_DATA: 'Invalid transaction data format. Please check your CSV file.',
    INSUFFICIENT_DATA: 'Not enough transaction data for analysis. Please provide at least 5 transactions.',
    API_CONFIG_ERROR: 'Server configuration error. Please contact support.',
    RATE_LIMIT_EXCEEDED: 'Too many requests. Please wait a moment and try again.',
    ANALYSIS_FAILED: 'Analysis failed. Please try again later.',
    UPLOAD_FAILED: 'File upload failed. Please check your file format and try again.',
    UPLOAD_ERROR: 'Upload error occurred. Please try again.',
    INTERNAL_ERROR: 'Internal server error. Please try again later.',
    UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.',
  };

  return errorMessages[errorCode || 'UNKNOWN_ERROR'] || errorMessages.UNKNOWN_ERROR;
}