import { useState } from 'react';
// Note: These imports will work once the packages are installed
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import axios, { AxiosResponse, AxiosError } from 'axios';
// import { useStore } from '../store';

// Generic API configuration
// const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.example.com';

// Placeholder API client - replace with actual axios instance once installed
export const apiClient = {
  get: async (url: string) => ({ data: [] }),
  post: async (url: string, data: any) => ({ data }),
  put: async (url: string, data: any) => ({ data }),
  delete: async (url: string) => ({ data: null }),
};

/*
// Uncomment when axios is installed:
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth
apiClient.interceptors.request.use((config: any) => {
  const { user } = useStore.getState();
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: any) => response,
  (error: any) => {
    if (error.response?.status === 401) {
      useStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
*/

// Placeholder API hook - replace with actual useQuery once @tanstack/react-query is installed
export function useApiQuery<T>(
  key: string | string[],
  endpoint: string,
  options?: {
    enabled?: boolean;
    refetchInterval?: number;
  }
) {
  const [data, setData] = useState<T | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const refetch = async () => {
    setIsLoading(true);
    try {
      const response = await apiClient.get(endpoint);
      setData(response.data as T);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  };

  return { data, isLoading, error, refetch };

  /*
  // Uncomment when @tanstack/react-query is installed:
  return useQuery({
    queryKey: Array.isArray(key) ? key : [key],
    queryFn: async (): Promise<T> => {
      const response = await apiClient.get(endpoint);
      return response.data;
    },
    enabled: options?.enabled ?? true,
    refetchInterval: options?.refetchInterval,
  });
  */
}

// Placeholder API mutation hook - replace with actual useMutation once @tanstack/react-query is installed
export function useApiMutation<TData, TVariables = any>(
  endpoint: string,
  method: 'post' | 'put' | 'delete' = 'post',
  options?: {
    onSuccess?: (data: TData) => void;
    onError?: (error: any) => void;
    invalidateKeys?: string[];
  }
) {
  const [isPending, setIsPending] = useState(false);

  const mutate = async (variables: TVariables) => {
    setIsPending(true);
    try {
      const response = await (apiClient as any)[method](endpoint, variables);
      const data = response.data;
      options?.onSuccess?.(data);
      return data;
    } catch (error) {
      options?.onError?.(error);
      throw error;
    } finally {
      setIsPending(false);
    }
  };

  return { mutate, isPending };

  /*
  // Uncomment when @tanstack/react-query is installed:
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (variables: TVariables): Promise<TData> => {
      const response = await apiClient[method](endpoint, variables);
      return response.data;
    },
    onSuccess: (data: TData) => {
      options?.onSuccess?.(data);
      if (options?.invalidateKeys) {
        options.invalidateKeys.forEach((key) => {
          queryClient.invalidateQueries({ queryKey: [key] });
        });
      }
    },
    onError: options?.onError,
  });
  */
}

// Custom hook for handling loading states
export function useApiState() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = async <T>(apiCall: () => Promise<T>): Promise<T | null> => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, execute, setError };
}
