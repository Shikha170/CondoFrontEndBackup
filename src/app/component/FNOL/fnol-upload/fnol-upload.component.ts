import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ClaimserviceService } from '../../../Service/claimservice.service';
import { FileUploadModule } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';




@Component({
  selector: 'app-fnol-upload',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,FileUploadModule],
  templateUrl: './fnol-upload.component.html',
  styleUrls: ['./fnol-upload.component.css']
})

export class FnolUploadComponent {
  
  constructor(private sanitizer: DomSanitizer,private claim:ClaimserviceService,private messageService: MessageService) {}

  @Input() uploadData: any; // <-- Input from parent to prefill

  @Output() formData = new EventEmitter<any>(); // <-- Emit complete upload data
  @Output() prev = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();

  uploadedPhotos: { file: File; preview: string }[] = [];
  uploadedFiles: {
    file: File;
    contentVisible: boolean;
    previewUrl?: SafeResourceUrl;
  }[] = [];

  selectedFileContent: { [key: string]: string | ArrayBuffer | null } = {};

 supportingDocuments:string[]=[];
  
  ngOnInit() {
    if (this.uploadData) {
      this.uploadedFiles = this.uploadData.uploadedFiles || [];
      this.uploadedPhotos = this.uploadData.uploadedPhotos || [];
      this.selectedFileContent = this.uploadData.selectedFileContent || {};
    }
  }

  // 🔹 File Upload
  onFileSelect(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.files) {
      this.uploadedFiles.length = 0;
      Array.from(target.files).forEach((file: File) => {
        const previewUrl = this.isPdf(file)
          ? this.sanitizer.bypassSecurityTrustResourceUrl(URL.createObjectURL(file))
          : undefined;

        this.uploadedFiles.push({
          file,
          contentVisible: false,
          previewUrl
        });
      });
    }
  }

  // 🔹 Toggle document preview
  toggleFileContent(fileEntry: {
    file: File;
    contentVisible: boolean;
    previewUrl?: SafeResourceUrl;
  }): void {
    fileEntry.contentVisible = !fileEntry.contentVisible;

    if (!this.isPdf(fileEntry.file) && fileEntry.contentVisible && !this.selectedFileContent[fileEntry.file.name]) {
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedFileContent[fileEntry.file.name] = reader.result;
      };
      reader.readAsText(fileEntry.file);
    }
  }

  // 🔹 File check
  isPdf(file: File): boolean {
    return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  }

  onPhotoSelect(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.files) {
      this.uploadedPhotos.length = 0;
      Array.from(target.files).forEach((file: File) => {
        this.uploadedPhotos.push({
          file,
          preview: URL.createObjectURL(file),
        });
      });
    }
  }

  removeFile(index: number): void {
    this.uploadedFiles.splice(index, 1);
  }

  removePhoto(index: number): void {
    this.uploadedPhotos.splice(index, 1);
  }

  // 🔸 Emit collected data and proceed
  nextStep() {
    this.formData.emit({
      uploads:this.supportingDocuments,
      uploadedFiles: this.uploadedFiles,
      uploadedPhotos: this.uploadedPhotos,
      selectedFileContent: this.selectedFileContent
    });
    this.next.emit();
  }

  prevStep() {
    this.prev.emit();
  }
  
  onUpload(event: any) {
    console.log("🔥 File Upload Event Triggered:", event.files);
    const files: File[] = event.files;

    // this.uploadedPhotos = files.map(file => ({
    //   file: file,
    //   preview: URL.createObjectURL(file) // Generates preview URL
    // }));
  
    // const supportingDocuments = this.claimForm.get('supportingDocuments') as FormArray;
 
    for (const file of files) {
      console.log("📂 Uploading File:", file.name);
      this.claim.upload({ img: file, name: file.name }).subscribe(
        (response: any) => {
          // Add file name and response file location to supportingDocuments FormArray
          this.supportingDocuments.push(response.fileLocation);
 
          console.log('File uploaded successfully:', response);
          console.log(this.supportingDocuments)

          this.messageService.add({
            severity: 'info',
            summary: 'File Uploaded',
            detail: `File ${file.name} has been uploaded successfully.`,
          });
        },
        (error) => {
          // console.error('File upload failed:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Upload Failed',
            detail: `Failed to upload file ${file.name}.`,
          });
        }
      );
    }
  }
}
