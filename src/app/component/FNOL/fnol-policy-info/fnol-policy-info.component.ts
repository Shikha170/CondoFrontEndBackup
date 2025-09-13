import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ <-- import FormsModule
import { ClaimserviceService } from '../../../Service/claimservice.service';

@Component({
  selector: 'app-fnol-policy-info',
  standalone: true,
  templateUrl: './fnol-policy-info.component.html',
  styleUrls: ['./fnol-policy-info.component.css'],
  imports: [CommonModule, FormsModule] 
})
export class FnolPolicyInfoComponent {

  constructor(private claim:ClaimserviceService){}
  @Output() formData = new EventEmitter<any>();
  @Input() initialData: any; 
  PolicyId: string = '';
  dateOfBirth: string = '';
  insuredName:string='';
  email:string='';
  contactNumber:string='';
  expirationDate:string=''

  ngOnInit() {
    if (this.initialData) {
      this.PolicyId = this.initialData.PolicyId || '';
      this.dateOfBirth = this.initialData.dateOfBirth || '';
      this.insuredName=this.initialData.insuredName || '';
      this.email=this.initialData.email || '';
      this.contactNumber=this.initialData.contactNumber|| '';
      this.expirationDate=this.initialData.expirationDate || '';
    }
  }

  nextStep() {
    this.formData.emit({
      PolicyId: this.PolicyId,
      dateOfBirth: this.dateOfBirth,
      insuredName:this.insuredName,
      email:this.email,
      contactNumber:this.contactNumber,
      expirationDate:this.expirationDate
    });
  }
  ValidatePolicyAndEmitData(): void {
    this.claim.ValidatePolicy(this.PolicyId).subscribe({
      next: (response) => {
        if (response.isValid) {
          this.formData.emit({
            PolicyId: this.PolicyId,
            dateOfBirth: this.dateOfBirth,
            insuredName: this.insuredName,
            email: this.email,
            contactNumber: this.contactNumber,
            expirationDate: this.expirationDate
          });
        } else {
          alert(response.message || 'Invalid Policy ID. Please enter a valid policy.');
        }
      },
      error: (error) => {
        console.error('Error validating policy:', error);
        alert('An error occurred while validating the Policy ID.');
      },
      complete: () => {
        console.log('Policy validation completed.');
      }
    });
  }
}