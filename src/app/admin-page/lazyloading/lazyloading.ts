import { Component, inject } from '@angular/core';
import { Logo } from '../../top/logo/logo';
import { Banner } from '../../top/banner/banner';
import { Tussentitel } from '../../tussentitel/tussentitel';
import { DatabaseService } from '../../database-service';

@Component({
  imports: [Logo, Banner, Tussentitel],
  selector: 'app-lazyloading',
  styleUrl: './lazyloading.css',
  templateUrl: './lazyloading.html',
})
export class Lazyloading {
  file: File | null = null;
  uploadedUrl = '';
  isUploading = false;
  errorMessage = '';

  private backendserver = inject(DatabaseService);

  async selectFile(event: Event): Promise<void> {
    const target = event.target as HTMLInputElement;
    const selectedFile = target.files?.[0];

    if (!selectedFile) {
      return;
    }

    this.file = selectedFile;
    target.value = '';
    await this.uploadFile();
  }

  async uploadFile(): Promise<void> {
    if (!this.file) {
      return;
    }

    this.isUploading = true;
    this.errorMessage = '';

    try {
      const newId = this.backendserver.createFileId();
      const safeName = this.file.name.replace(/[^\w.-]/g, '_');
      const path = `files/${newId}/${safeName}`;
      this.uploadedUrl = await this.backendserver.uploadFile(path, this.file);
    } catch (err) {
      console.error('Upload mislukt:', err);
      this.errorMessage = 'Uploaden is niet gelukt.';
    } finally {
      this.isUploading = false;
    }
  }
}