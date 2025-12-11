import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  details?: string;
  hint?: string;
  duration?: number;
  dismissible?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastsSubject = new BehaviorSubject<ToastMessage[]>([]);
  public toasts$ = this.toastsSubject.asObservable();

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  showSuccess(title: string, message: string, duration: number = 5000): string {
    const toast: ToastMessage = {
      id: this.generateId(),
      type: 'success',
      title,
      message,
      duration,
      dismissible: true
    };
    this.addToast(toast);
    return toast.id;
  }

  showError(title: string, message: string, details?: string, hint?: string, duration?: number): string {
    const toast: ToastMessage = {
      id: this.generateId(),
      type: 'error',
      title,
      message,
      details,
      hint,
      duration: duration || 0, // Don't auto-dismiss error messages by default
      dismissible: true
    };
    this.addToast(toast);
    return toast.id;
  }

  showWarning(title: string, message: string, duration: number = 7000): string {
    const toast: ToastMessage = {
      id: this.generateId(),
      type: 'warning',
      title,
      message,
      duration,
      dismissible: true
    };
    this.addToast(toast);
    return toast.id;
  }

  showInfo(title: string, message: string, duration: number = 5000): string {
    const toast: ToastMessage = {
      id: this.generateId(),
      type: 'info',
      title,
      message,
      duration,
      dismissible: true
    };
    this.addToast(toast);
    return toast.id;
  }

  private addToast(toast: ToastMessage): void {
    const currentToasts = this.toastsSubject.value;
    this.toastsSubject.next([...currentToasts, toast]);

    // Auto-dismiss if duration is set
    if (toast.duration && toast.duration > 0) {
      setTimeout(() => {
        this.dismissToast(toast.id);
      }, toast.duration);
    }
  }

  dismissToast(id: string): void {
    const currentToasts = this.toastsSubject.value;
    const filteredToasts = currentToasts.filter(toast => toast.id !== id);
    this.toastsSubject.next(filteredToasts);
  }

  clearAll(): void {
    this.toastsSubject.next([]);
  }
}