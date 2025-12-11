export interface ApiError {
  timestamp: string;
  success: boolean;
  error: string;
  message: string;
  details?: string;
  hint?: string;
  fieldErrors?: { [key: string]: string };
}

export interface ApiResponse<T = any> {
  timestamp: string;
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  details?: string;
  hint?: string;
  fieldErrors?: { [key: string]: string };
}

export class ErrorHandlerService {
  static extractErrorMessage(error: any): string {
    // Handle different types of errors
    if (error.error) {
      // Backend validation error with structured response
      if (error.error.message) {
        return error.error.message;
      }
      // Simple error message
      if (typeof error.error === 'string') {
        return error.error;
      }
    }
    
    // HTTP error messages
    if (error.status) {
      switch (error.status) {
        case 0:
          return 'Unable to connect to server. Please check your internet connection.';
        case 400:
          return 'Invalid request. Please check your input and try again.';
        case 404:
          return 'Service not found. Please contact support.';
        case 500:
          return 'Server error occurred. Please try again later.';
        case 503:
          return 'Service temporarily unavailable. Please try again later.';
        default:
          return `Error ${error.status}: ${error.statusText || 'Unknown error occurred'}`;
      }
    }
    
    // Fallback for unknown errors
    return error.message || 'An unexpected error occurred. Please try again.';
  }

  static extractFieldErrors(error: any): { [key: string]: string } {
    if (error.error && error.error.fieldErrors) {
      return error.error.fieldErrors;
    }
    return {};
  }

  static extractHint(error: any): string | null {
    if (error.error && error.error.hint) {
      return error.error.hint;
    }
    return null;
  }

  static isApiError(error: any): boolean {
    return error.error && 
           typeof error.error === 'object' && 
           'success' in error.error && 
           error.error.success === false;
  }
}