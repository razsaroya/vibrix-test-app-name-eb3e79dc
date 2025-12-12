// Generated types for the application services
// This file is automatically managed by the VibeAppBuilder workflow

export interface BaseService {
  id: string;
  name: string;
}

export interface ServiceConfig {
  endpoint: string;
  apiKey?: string;
  timeout?: number;
}

// Add your custom service types here
export type ServiceType = 'api' | 'database' | 'storage' | 'auth' | 'notification';

export interface Service extends BaseService {
  type: ServiceType;
  config: ServiceConfig;
  enabled: boolean;
}

export interface ServiceResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: number;
}

export interface ServiceError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// Template for service implementations
export interface ServiceImplementation<T = unknown> {
  initialize(): Promise<void>;
  execute(params: T): Promise<ServiceResponse>;
  cleanup(): Promise<void>;
}