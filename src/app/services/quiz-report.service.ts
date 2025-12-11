import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiResponse, ErrorHandlerService } from './error-handler.service';

export interface QuizReportRequest {
  quizCode: string;
  totalMarks: number;
  nameToReject?: string;
  quizName?: string;
  quizDate?: string;
}

@Injectable({
  providedIn: 'root'
})
export class QuizReportService {
  private readonly baseUrl = 'http://localhost:8080/api/quiz-reports';

  constructor(private http: HttpClient) {}

  generateReport(request: QuizReportRequest): Observable<Blob> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post(
      `${this.baseUrl}/generate`,
      request,
      { 
        headers,
        responseType: 'blob',
        observe: 'body'
      }
    ).pipe(
      catchError(this.handleError)
    );
  }

  testRequest(request: QuizReportRequest): Observable<ApiResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<ApiResponse>(
      `${this.baseUrl}/test`,
      request,
      { headers }
    ).pipe(
      catchError(this.handleError)
    );
  }

  checkHealth(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.baseUrl}/health`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => error);
  }
}