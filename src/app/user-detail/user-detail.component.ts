import { Component } from '@angular/core';
// import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
// import { faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CommonComponent } from '../common/common.component';
import { RouterLink } from '@angular/router';
import { SharedService } from '../shared.service';
import { DialogModule } from 'primeng/dialog';
import { StepperModule } from 'primeng/stepper';
import { FileUploadModule } from 'primeng/fileupload';

@Component({
  selector: 'app-user-detail',
  imports: [FileUploadModule,StepperModule, DialogModule,RouterLink,FormsModule, ReactiveFormsModule,InputTextModule, CalendarModule, DropdownModule,ButtonModule,CommonModule,ProgressBarModule,ToastModule,CommonComponent],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css',
  standalone: true,
  providers: [MessageService] // Provide the MessageService here
})
export class UserDetailComponent {
  // info=faCircleInfo;
  basicInfoForm: FormGroup;
  additionalInfoForm: FormGroup;
  currentSection = 1;
  progress = 1; // Initial progress percentage
  progressColor = 'red'; // Initial progress color
  isCollapsed: boolean = true;
  genders = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
    { label: 'Other', value: 'Other' }
  ];
 
 
 
  constructor(private fb: FormBuilder,private messageService: MessageService,private sharedService: SharedService) {
   
    this.sharedService.isCollapsed$.subscribe(value => {
      this.isCollapsed = value;
    });
    this.basicInfoForm = this.fb.group({
      fullName: ['', Validators.required],
      dob: ['', Validators.required],
      age: [{ value: '', disabled: true }], // Disabled for read-only
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
 
    this.additionalInfoForm = this.fb.group({
      contactNumber: ['', Validators.required],
      address: [''],
      pan: ['', Validators.required],
      aadhaar: ['', Validators.required],
      passport: [''] // Optional field
    });
  }
 
  nextSection() {
    this.currentSection = 2;
    this.progress = 50;
    this.progressColor = 'green';
  }
 
  previousSection() {
    this.currentSection = 1;
    this.progress = 1;
    this.progressColor = 'red';
  }
 
  calculateAge() {
    const dob = this.basicInfoForm.get('dob')?.value;
    if (dob) {
      const dobDate = new Date(dob);
      const today = new Date();
      let age = today.getFullYear() - dobDate.getFullYear();
      const monthDiff = today.getMonth() - dobDate.getMonth();
 
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
        age--;
      }
 
      this.basicInfoForm.get('age')?.setValue(age);
    }
  }
  generateQuoteNumber(): string {
    const timestamp = Date.now().toString(); // Current timestamp for uniqueness
    const random = Math.floor(Math.random() * 10000).toString(); // Random 4-digit number
    return `Q-${timestamp}-${random}`; // Combine for uniqueness
  }
 
  quoteNumber: string = ''; // Variable to store the generated quote number
  showQuoteModal: boolean = false;
 
  onSubmit(){
    
    this.progress = 100;
   
    console.log('Basic Info:', this.basicInfoForm.value);
    console.log('Additional Info:', this.additionalInfoForm.value);
    this.quoteNumber = this.generateQuoteNumber();
 
    this.showQuoteModal = true;
  }
 
 
showToast() {
  this.messageService.add({
    severity: 'success',
    summary: 'Registration Completed',
    detail: 'Your registration has been successfully completed!'
});
}
uploadedFiles: any[] = []; // Array to store files

  // Called when files are uploaded successfully
  onUpload(event: any): void {
    for (const file of event.files) {
      // Save object URL for previewing images
      const objectURL = URL.createObjectURL(file);
      this.uploadedFiles.push({ ...file, objectURL });
    }
  }

  // Handle file removal from the preview
  onRemove(event: any): void {
    const removedFileName = event.file.name;
    this.uploadedFiles = this.uploadedFiles.filter((file) => file.name !== removedFileName);
  }

  // Start Upload Logic (can be customized to call API)
  startUpload(): void {
    console.log('Starting upload of files:', this.uploadedFiles);
  }

  // Cancel Upload Logic
  cancelUpload(): void {
    this.uploadedFiles = [];
    console.log('Upload cancelled');
  }

  // Check if a file is an image
  isImage(file: any): boolean {
    return ['image/jpeg', 'image/png', 'image/jpg'].includes(file.type);
  }

  // Delete file from preview list
  deleteFile(file: any): void {
    this.uploadedFiles = this.uploadedFiles.filter((f) => f !== file);
    console.log(`Deleted file: ${file.name}`);
  }
}
