import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ClaimserviceService } from '../../../Service/claimservice.service';

@Component({
  selector: 'app-fnol-review-submit',
  standalone: true,
  templateUrl: './fnol-review-submit.component.html',
  styleUrls: ['./fnol-review-submit.component.css'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class FnolReviewSubmitComponent implements OnChanges {

constructor(private claim:ClaimserviceService){

}
@Input() policyData: any; // Add this line to accept policy data as an input
  @Input() incidentData: any;
  @Input() uploadData: any;

  @Output() prev = new EventEmitter<void>();
  @Output() submit = new EventEmitter<any>();

  claims: any = [];
  claimDetails: any = [];
  // Display Variables
  incidentDetails: any = {};
  followUpData: any = {};
  uploadedDocs: string[] = [];
  uploadedPhotos: { name: string }[] = [];

  // Dummy
  claimId = 'CLM-' + new Date().toISOString().split('T')[0].replace(/-/g, '') + '-0012';
  showConfirmation = false;
  showPreviewModal = false;
  onSubmit() {

    this.showConfirmation = true;
    const finalData = {
      policy: this.policyData || {},
      incident: this.incidentData || {},
      upload: this.uploadData || {}
    };

    console.log('Emitting Final Data from Review Submit Component:', finalData);
    this.submit.emit(finalData); // Emit the combined data
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (this.incidentData) {
      this.incidentDetails = {
        PolicyId: this.incidentData.PolicyId,
        dateOfBirth: this.incidentData.dateOfBirth,
        
        insuredName:this.incidentData.insuredName,
        email:this.incidentData.email,
        contactNumber:this.incidentData.contactNumber,
        expirationDate:this.incidentData.expirationDate
      };

      this.followUpData = {
        apartmentUnit:this.incidentData.apartmentUnit,
        lossLocationAddress: this.incidentData.lossLocationAddress,
        lossDescription: this.incidentData.lossDescription,
        incidentTypes: this.incidentData.incidentTypes || [],
        selectedDamageItems: this.incidentData.selectedDamageItems || [],
        selectedLiabilityItems: this.incidentData.selectedLiabilityItems || [],
        selectedLossOfUseItems: this.incidentData.selectedLossOfUseItems || [],
        // affectedPersonName: this.affectedPersonName,
        // affectedPersonContact: this.affectedPersonContact,
        // requiredMedical: this.requiredMedical,
        damageItems: this.incidentData.selectedDamageItems || [],
        damageNotes: this.incidentData.damageNotes || '',
        damageExpense: this.incidentData.damageExpense || 0,
        lossOfUseItems: this.incidentData.selectedLossOfUseItems || [],
        lossNotes: this.incidentData.lossNotes || '',
        lossExpense: this.incidentData.lossExpense || 0,
        liabilityItems: this.incidentData.selectedLiabilityItems || [],
        estimatedClaim: this.incidentData.estimatedClaim || '',
        liabilityImpact: this.incidentData.liabilityImpact || '',
        liabilityExpense: this.incidentData.liabilityExpense || 0,
        // UploadedPhotos:this.uploadData.uploads,
        uploadPhotos: Array.isArray(this.uploadData?.uploads) ? this.uploadData.uploads : []

      };
    }

    // if (this.uploadData) {
    //   this.uploadedDocs = this.uploadData.files?.map((f: any) => f.file.name) || [];
    //   this.uploadedPhotos = this.uploadData.photos?.map((p: any) => ({ name: p.file.name })) || [];
    // }
  }

  get totalExpense(): number {
    return (
      (this.followUpData.damageExpense || 0) +
      (this.followUpData.lossExpense || 0) +
      (this.followUpData.liabilityExpense || 0)
    );
  }

  prevStep() {
    this.prev.emit();
  }

  submitForm() {
  

    const test={
      policyId: this.incidentData.PolicyId,
      expirationDate: this.incidentData.expirationDate,
      insuredName:this.incidentData.insuredName,
      email:this.incidentData.email,
      contactNumber:this.incidentData.contactNumber,
      dateOfBirth:this.incidentData.dateOfBirth,
      address: "123 Elm Street",
      apartmentUnit:this.incidentData.apartmentUnit,
      coverageLimit: 50000,
      // uploadPhotos: this.uploadData.uploads,
      uploadPhotos: Array.isArray(this.uploadData?.uploads) ? this.uploadData.uploads : [],
      uploadDocuments: "url-to-document",
      lossDescription: "Fire damage to kitchen",
      lossLocationAddress: this.incidentData.lossLocationAddress,
      witnessName: "Jane Smith",
      witnessContact: "9876543210",
      witnessAddress: "456 Pine Avenue",
      userClaimAmount: this.incidentData.userClaimAmount,
      isAdditionalLivingExpenseTaken: true,
      isPersonalBelongingsOrStructuralDamageTaken: true,
      isPersonalLiabilityTaken: false
  }
  
  try {
    
    this.claim.CreateClaim(test);
    setTimeout(() => {
      if (this.claim.latestClaimData) {
        // Assign the latest claim data
        this.claimDetails = this.claim.latestClaimData;
        console.log('Updated Claim Details:', this.claimDetails);

        // Extract claimId separately if needed
        this.claimId = this.claimDetails.claimId;
        console.log('Extracted Claim ID:', this.claimId);

        // Show confirmation modal
        this.showConfirmation = true;
      } else {
        console.error('Claim data not available yet!');
      }
    }, 2000); // Wait for 2 seconds (adjust based on API response time)
  } catch (error) {
    console.error('Error during claim creation:', error);
  }

  }

  closeConfirmation(): void {
    this.showConfirmation = false;
  }

  

}
