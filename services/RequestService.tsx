// services/RequestService.ts
import { API_BASE_URL } from '@/constants/api';
import { AuthUtils } from '@/utils/AuthUtils';

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status: number;
  success: boolean;
}

export interface PaginatedResponse<T = any> extends ApiResponse<T> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

class RequestService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const token = AuthUtils.getAuthToken();
    
    const defaultHeaders: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
      ...options,
      credentials: 'include',
    };

    try {
      const response = await fetch(url, config);
      
      const contentType = response.headers.get('content-type');
      let data;
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      // Handle token expiration
      if (response.status === 401) {
        AuthUtils.clearAuthData();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        throw new Error('Authentication failed');
      }

      return {
        data,
        message: data.message || (response.ok ? 'Success' : 'Request failed'),
        status: response.status,
        success: response.ok,
      };
    } catch (error) {
      console.error('API Request failed:', error);
      throw new Error(
        error instanceof Error ? error.message : 'Network request failed'
      );
    }
  }

  // GET request
  async get<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'GET',
      ...options,
    });
  }

  // POST request
  async post<T>(endpoint: string, data?: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
      ...options,
    });
  }

  // PUT request
  async put<T>(endpoint: string, data?: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
      ...options,
    });
  }

  // PATCH request
  async patch<T>(endpoint: string, data?: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
      ...options,
    });
  }

  // DELETE request
  async delete<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
      ...options,
    });
  }

  // Upload file
  async upload<T>(endpoint: string, formData: FormData): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const token = AuthUtils.getAuthToken();

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: token ? { 
          'Authorization': `Bearer ${token}`,
        } : {},
        body: formData,
        credentials: 'include',
      });

      const data = await response.json();

      if (response.status === 401) {
        AuthUtils.clearAuthData();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        throw new Error('Authentication failed');
      }

      return {
        data,
        message: data.message || 'Upload successful',
        status: response.status,
        success: response.ok,
      };
    } catch (error) {
      console.error('Upload request failed:', error);
      throw new Error(
        error instanceof Error ? error.message : 'Upload failed'
      );
    }
  }

  // Download file
  async download(endpoint: string, filename?: string): Promise<void> {
    const url = `${this.baseURL}${endpoint}`;
    const token = AuthUtils.getAuthToken();

    try {
      const response = await fetch(url, {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Download failed');
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Download failed:', error);
      throw error;
    }
  }

  // Set auth token (convenience method)
  setAuthToken(token: string, days: number = 7): void {
    AuthUtils.setAuthToken(token, days);
  }

  // Get auth token (convenience method)
  getAuthToken(): string | null {
    return AuthUtils.getAuthToken();
  }

  // Set user data (convenience method)
  setUserData(user: any, days: number = 7): void {
    AuthUtils.setUserData(user, days);
  }

  // Get user data (convenience method)
  getUserData(): any {
    return AuthUtils.getUserData();
  }

  // Clear all auth data (convenience method)
  clearAuthData(): void {
    AuthUtils.clearAuthData();
  }

  // Check if user is authenticated (convenience method)
  isAuthenticated(): boolean {
    return AuthUtils.isAuthenticated();
  }

  // Set refresh token (convenience method)
  setRefreshToken(token: string, days: number = 30): void {
    AuthUtils.setRefreshToken(token, days);
  }

  // Get refresh token (convenience method)
  getRefreshToken(): string | null {
    return AuthUtils.getRefreshToken();
  }

  // Check if token needs refresh
  needsTokenRefresh(): boolean {
    const token = AuthUtils.getAuthToken();
    return token ? AuthUtils.needsTokenRefresh(token) : true;
  }

  // Validate current token
  isTokenValid(): boolean {
    const token = AuthUtils.getAuthToken();
    return token ? !AuthUtils.isTokenExpired(token) : false;
  }
}

export const requestService = new RequestService();

export default RequestService;