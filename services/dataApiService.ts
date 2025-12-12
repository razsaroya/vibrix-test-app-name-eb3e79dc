/**
 * Data API Service
 * Client for communicating with the VibeAppBuilder server data API
 * Provides CRUD operations for any table through the server endpoints
 */

import Constants from 'expo-constants';

// Types
export interface DataApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  count?: number;
  page?: number;
  limit?: number;
  message?: string;
}

export interface CreateItemRequest {
  table: string;
  data: Record<string, any>;
}

export interface UpdateItemRequest {
  table: string;
  data: Record<string, any>;
}

export interface QueryParams {
  table: string;
  filters?: Record<string, any>;
  page?: number;
  limit?: number;
  search_column?: string;
  search_term?: string;
}

// API configuration
const API_CONFIG = {
  baseUrl: Constants.expoConfig?.extra?.apiUrl || process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000',
  endpoints: {
    data: '/api/data',
    count: '/api/data/count'
  }
};

/**
 * Data API Service Class
 */
class DataApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_CONFIG.baseUrl;
  }

  /**
   * Build query string from parameters
   */
  private buildQueryString(params: Record<string, any>): string {
    const searchParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (typeof value === 'object') {
          searchParams.append(key, JSON.stringify(value));
        } else {
          searchParams.append(key, value.toString());
        }
      }
    });
    
    return searchParams.toString();
  }

  /**
   * Make HTTP request with error handling
   */
  private async request<T>(
    url: string, 
    options: RequestInit = {}
  ): Promise<DataApiResponse<T>> {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
          success: false,
          error: errorData.error || `HTTP ${response.status}: ${response.statusText}`
        };
      }

      const data = await response.json();
      return data;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error occurred'
      };
    }
  }

  // ==================== ITEMS CRUD ====================

  /**
   * Get items with optional filtering, pagination, and search
   */
  async getItems(params: QueryParams): Promise<DataApiResponse> {
    const queryString = this.buildQueryString(params);
    const url = `${this.baseUrl}${API_CONFIG.endpoints.data}?${queryString}`;
    
    return this.request(url);
  }

  /**
   * Get items from a specific table
   */
  async getTableItems(
    table: string, 
    filters?: Record<string, any>
  ): Promise<DataApiResponse> {
    return this.getItems({ table, filters });
  }

  /**
   * Get paginated items from a table
   */
  async getPaginatedItems(
    table: string,
    page: number = 1,
    limit: number = 10,
    filters?: Record<string, any>
  ): Promise<DataApiResponse> {
    return this.getItems({ table, page, limit, filters });
  }

  /**
   * Search items in a table
   */
  async searchItems(
    table: string,
    searchColumn: string,
    searchTerm: string
  ): Promise<DataApiResponse> {
    return this.getItems({
      table,
      search_column: searchColumn,
      search_term: searchTerm
    });
  }

  /**
   * Get count of items in a table
   */
  async getItemCount(
    table: string,
    filters?: Record<string, any>
  ): Promise<DataApiResponse<{ count: number }>> {
    const queryString = this.buildQueryString({ table, filters });
    const url = `${this.baseUrl}${API_CONFIG.endpoints.count}?${queryString}`;
    
    return this.request(url);
  }

  /**
   * Get a single item by ID
   */
  async getItem(table: string, id: string): Promise<DataApiResponse> {
    const url = `${this.baseUrl}${API_CONFIG.endpoints.data}/${table}/${id}`;
    return this.request(url);
  }

  /**
   * Create a new item
   */
  async createItem(table: string, data: Record<string, any>): Promise<DataApiResponse> {
    const url = `${this.baseUrl}${API_CONFIG.endpoints.data}`;
    
    return this.request(url, {
      method: 'POST',
      body: JSON.stringify({ table, data }),
    });
  }

  /**
   * Update an existing item
   */
  async updateItem(
    table: string, 
    id: string, 
    data: Record<string, any>
  ): Promise<DataApiResponse> {
    const url = `${this.baseUrl}${API_CONFIG.endpoints.data}/${table}/${id}`;
    
    return this.request(url, {
      method: 'PUT',
      body: JSON.stringify({ table, data }),
    });
  }

  /**
   * Delete an item
   */
  async deleteItem(table: string, id: string): Promise<DataApiResponse> {
    const url = `${this.baseUrl}${API_CONFIG.endpoints.data}/${table}/${id}`;
    
    return this.request(url, {
      method: 'DELETE',
    });
  }

  // ==================== CONVENIENCE METHODS ====================

  /**
   * Generic CRUD operations for any table
   */
  table(tableName: string) {
    return {
      // Get all items
      getAll: (filters?: Record<string, any>) => 
        this.getTableItems(tableName, filters),
      
      // Get paginated items
      getPaginated: (page: number = 1, limit: number = 10, filters?: Record<string, any>) =>
        this.getPaginatedItems(tableName, page, limit, filters),
      
      // Search items
      search: (column: string, term: string) =>
        this.searchItems(tableName, column, term),
      
      // Get count
      count: (filters?: Record<string, any>) =>
        this.getItemCount(tableName, filters),
      
      // Get single item
      get: (id: string) =>
        this.getItem(tableName, id),
      
      // Create item
      create: (data: Record<string, any>) =>
        this.createItem(tableName, data),
      
      // Update item
      update: (id: string, data: Record<string, any>) =>
        this.updateItem(tableName, id, data),
      
      // Delete item
      delete: (id: string) =>
        this.deleteItem(tableName, id),
    };
  }

  // ==================== UTILITY METHODS ====================

  /**
   * Check if the service is properly configured
   */
  isConfigured(): boolean {
    return Boolean(this.baseUrl);
  }

  /**
   * Test the connection to the API
   */
  async testConnection(): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/health`);
      
      if (!response.ok) {
        return { 
          success: false, 
          error: `API health check failed: ${response.status}` 
        };
      }

      const data = await response.json();
      
      if (data.status !== 'ok') {
        return { 
          success: false, 
          error: 'API is not healthy' 
        };
      }

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Connection failed'
      };
    }
  }

  /**
   * Get the base URL being used
   */
  getBaseUrl(): string {
    return this.baseUrl;
  }
}

// Export singleton instance
export const dataApiService = new DataApiService();

// Export default
export default dataApiService;