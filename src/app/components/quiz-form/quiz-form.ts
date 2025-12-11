import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuizReportService, QuizReportRequest } from '../../services/quiz-report.service';
import { ErrorHandlerService } from '../../services/error-handler.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-quiz-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './quiz-form.html',
  styleUrl: './quiz-form.scss'
})
export class QuizFormComponent {
  quizForm: FormGroup;
  isLoading = false;
  fieldErrors: { [key: string]: string } = {};

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private quizReportService: QuizReportService,
    private toastService: ToastService
  ) {
    this.quizForm = this.fb.group({
      quizDate: ['', Validators.required],
      quizCode: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      quizName: ['', [Validators.maxLength(200)]],
      totalMarks: ['', [Validators.required, Validators.min(1), Validators.max(1000)]],
      nameToReject: ['', [Validators.maxLength(500)]] // Optional field - comma-separated names to reject
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  clearMessages() {
    this.fieldErrors = {};
  }

  async generateReport() {
    if (this.quizForm.valid) {
      this.isLoading = true;
      this.clearMessages();

      try {
        const formData = this.quizForm.value;
        
        // Prepare request data according to backend API
        const request: QuizReportRequest = {
          quizCode: formData.quizCode,
          totalMarks: parseInt(formData.totalMarks),
          nameToReject: formData.nameToReject || undefined,
          quizName: formData.quizName || undefined,
          quizDate: formData.quizDate || undefined
        };
        
        // Call the API
        const response = await this.quizReportService.generateReport(request).toPromise();

        if (response) {
          // Create a blob URL and trigger download
          const blob = new Blob([response], { type: 'application/zip' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `quiz-report-${formData.quizCode}-${formData.quizDate || 'latest'}.zip`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);

          // Show success toast
          this.toastService.showSuccess(
            'Success!', 
            'Report generated successfully and download started!'
          );
          
          // Reset form after successful download
          setTimeout(() => {
            this.quizForm.reset();
          }, 2000);
        }
      } catch (error: any) {
        console.error('Error generating report:', error);
        this.handleApiError(error);
      } finally {
        this.isLoading = false;
      }
    } else {
      // Mark all fields as touched to show validation errors
      this.markFormGroupTouched();
      this.toastService.showError(
        'Validation Error', 
        'Please fill in all required fields correctly.'
      );
    }
  }

  private handleApiError(error: any) {
    // Extract field-specific errors
    this.fieldErrors = ErrorHandlerService.extractFieldErrors(error);
    
    // Extract main error message and details
    const errorMessage = ErrorHandlerService.extractErrorMessage(error);
    const hintMessage = ErrorHandlerService.extractHint(error);
    
    // Determine title and message based on error content
    let title = 'Error';
    let message = errorMessage;
    
    if (Object.keys(this.fieldErrors).length > 0) {
      title = 'Validation Error';
      message = 'Please correct the errors in the form fields below.';
    }
    
    // Show error toast
    this.toastService.showError(
      title,
      message,
      undefined, // details
      hintMessage || undefined
    );
  }

  private markFormGroupTouched() {
    Object.keys(this.quizForm.controls).forEach(key => {
      this.quizForm.get(key)?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    // Check for server-side field errors first
    if (this.fieldErrors[fieldName]) {
      return this.fieldErrors[fieldName];
    }
    
    // Then check for client-side validation errors
    const field = this.quizForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${this.getFieldDisplayName(fieldName)} is required`;
      }
      if (field.errors['minlength']) {
        return `${this.getFieldDisplayName(fieldName)} must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['maxlength']) {
        return `${this.getFieldDisplayName(fieldName)} cannot exceed ${field.errors['maxlength'].requiredLength} characters`;
      }
      if (field.errors['min']) {
        return `${this.getFieldDisplayName(fieldName)} must be at least ${field.errors['min'].min}`;
      }
      if (field.errors['max']) {
        return `${this.getFieldDisplayName(fieldName)} cannot exceed ${field.errors['max'].max}`;
      }
    }
    return '';
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      'quizCode': 'Quiz Code',
      'quizName': 'Quiz Name', 
      'quizDate': 'Quiz Date',
      'totalMarks': 'Total Marks',
      'nameToReject': 'Names to Reject'
    };
    return displayNames[fieldName] || fieldName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
  }
}
