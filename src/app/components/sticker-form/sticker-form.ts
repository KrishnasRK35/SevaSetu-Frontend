import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StickerService } from '../../services/sticker.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-sticker-form',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sticker-form.html',
  styleUrl: './sticker-form.scss'
})
export class StickerFormComponent {
  excelFile: File | null = null;
  stickerTemplateFile: File | null = null;
  excelFileName: string = '';
  templateFileName: string = '';
  isGenerating: boolean = false;

  constructor(
    private stickerService: StickerService,
    private toastService: ToastService,
    private router: Router
  ) {}

  onExcelFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      if (this.isValidExcelFile(file)) {
        this.excelFile = file;
        this.excelFileName = file.name;
      } else {
        this.toastService.showError('Invalid File', 'Please select a valid Excel file (.xlsx or .xls)');
        event.target.value = '';
      }
    }
  }

  onTemplateFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      if (this.isValidImageFile(file)) {
        this.stickerTemplateFile = file;
        this.templateFileName = file.name;
      } else {
        this.toastService.showError('Invalid File', 'Please select a valid image file (.png, .jpg, or .jpeg)');
        event.target.value = '';
      }
    }
  }

  isValidExcelFile(file: File): boolean {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel'
    ];
    return validTypes.includes(file.type) || file.name.endsWith('.xlsx') || file.name.endsWith('.xls');
  }

  isValidImageFile(file: File): boolean {
    return file.type.startsWith('image/') || 
           file.name.endsWith('.png') || 
           file.name.endsWith('.jpg') || 
           file.name.endsWith('.jpeg');
  }

  canGenerate(): boolean {
    return this.excelFile !== null && this.stickerTemplateFile !== null && !this.isGenerating;
  }

  generateStickers(): void {
    if (!this.canGenerate()) {
      return;
    }

    this.isGenerating = true;
    
    this.stickerService.generateStickers(this.excelFile!, this.stickerTemplateFile!).subscribe({
      next: (blob: Blob) => {
        this.downloadPdf(blob);
        this.toastService.showSuccess('Success', 'Stickers generated successfully!');
        this.isGenerating = false;
      },
      error: (error) => {
        console.error('Error generating stickers:', error);
        this.toastService.showError('Generation Failed', 'Failed to generate stickers. Please try again.');
        this.isGenerating = false;
      }
    });
  }

  private downloadPdf(blob: Blob): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `prasadam_stickers_${timestamp}.pdf`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
