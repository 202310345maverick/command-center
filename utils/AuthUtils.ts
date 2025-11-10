export class AuthUtils {
  // Cookie management methods
  static getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null;
    
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(';').shift() || null;
    }
    return null;
  }

  static setCookie(name: string, value: string, days: number = 7): void {
    if (typeof document === 'undefined') return; 
    
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = `expires=${date.toUTCString()}`;
    const isProduction = process.env.NODE_ENV === 'production';
    const secureFlag = isProduction ? '; Secure' : '';
    document.cookie = `${name}=${value}; ${expires}; path=/; SameSite=Strict${secureFlag}`;
  }

  static deleteCookie(name: string): void {
    if (typeof document === 'undefined') return; 
    
    const isProduction = process.env.NODE_ENV === 'production';
    const secureFlag = isProduction ? '; Secure' : '';
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Strict${secureFlag}`;
  }

  // Auth token methods
  static setAuthToken(token: string, days: number = 7): void {
    this.setCookie('auth_token', token, days);
  }

  static getAuthToken(): string | null {
    return this.getCookie('auth_token');
  }

  // User data methods
  static setUserData(user: any, days: number = 7): void {
    this.setCookie('user_data', JSON.stringify(user), days);
  }

  static getUserData(): any {
    const userData = this.getCookie('user_data');
    return userData ? JSON.parse(userData) : null;
  }

  // Refresh token methods
  static setRefreshToken(token: string, days: number = 30): void {
    this.setCookie('refresh_token', token, days);
  }

  static getRefreshToken(): string | null {
    return this.getCookie('refresh_token');
  }

  // Clear all auth data
  static clearAuthData(): void {
    this.deleteCookie('auth_token');
    this.deleteCookie('user_data');
    this.deleteCookie('refresh_token');
  }

  // Check if user is authenticated
  static isAuthenticated(): boolean {
    return !!this.getCookie('auth_token');
  }

  // Validate token expiration (basic check)
  static isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }

  // Get token expiration time
  static getTokenExpiration(token: string): Date | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return new Date(payload.exp * 1000);
    } catch {
      return null;
    }
  }

  // Check if token needs refresh (within 5 minutes of expiry)
  static needsTokenRefresh(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiresIn = payload.exp * 1000 - Date.now();
      return expiresIn < 5 * 60 * 1000; // 5 minutes
    } catch {
      return true;
    }
  }
}

export default AuthUtils;