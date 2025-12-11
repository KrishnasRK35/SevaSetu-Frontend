import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StickerService {
  private apiUrl = 'http://localhost:8081/api/stickers';

  constructor(private http: HttpClient) {}

  generateStickers(excelFile: File, stickerTemplate: File): Observable<Blob> {
    const formData = new FormData();
    formData.append('excelFile', excelFile);
    formData.append('stickerTemplate', stickerTemplate);

    return this.http.post(`${this.apiUrl}/generate`, formData, {
      responseType: 'blob',
      headers: new HttpHeaders({
        'Accept': 'application/pdf'
      })
    });
  }
}
