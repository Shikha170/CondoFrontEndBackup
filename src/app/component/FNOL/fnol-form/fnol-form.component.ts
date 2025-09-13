import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FnolPolicyInfoComponent } from '../fnol-policy-info/fnol-policy-info.component';
import { FnolIncidentDetailsComponent } from '../fnol-incident-details/fnol-incident-details.component';
import { FnolUploadComponent } from '../fnol-upload/fnol-upload.component';
import { FnolReviewSubmitComponent } from '../fnol-review-submit/fnol-review-submit.component';
import { StepIndicatorComponent } from '../shared/step-indicator/step-indicator.component';
import { ClaimserviceService } from '../../../Service/claimservice.service';
import { RouterLink } from '@angular/router';
import { SharedService } from '../../../shared.service';
import { CommonComponent } from '../../../common/common.component';

@Component({
  selector: 'app-fnol-form',
  standalone: true,
  imports: [
    CommonModule,
    FnolPolicyInfoComponent,
    FnolIncidentDetailsComponent,
    FnolUploadComponent,
    FnolReviewSubmitComponent,
    StepIndicatorComponent,
    RouterLink,
    CommonComponent
  ],
  templateUrl: './fnol-form.component.html',
  styleUrls: ['./fnol-form.component.css']
})
export class FnolFormComponent {
  currentStep = 0;
  claims: any = [];
  claimDetails: any = [];
  claimId = 'CLM-' + new Date().toISOString().split('T')[0].replace(/-/g, '') + '-0012';
  steps = [
    { label: 'Policy Info' },
    { label: 'Incident Details' },
    { label: 'Upload Evidence' },
    { label: 'Review & Submit' }
  ];
  showConfirmation = false;
  showPreviewModal = false;
  // Step data storage
  policyFormData: any;
  incidentFormData: any;
  // uploadFormData: any;
  uploadFormData: any; 
  isCollapsed: boolean = true;
  constructor(private claimService: ClaimserviceService,private sharedService:SharedService) {
    this.sharedService.isCollapsed$.subscribe(value => {
      this.isCollapsed = value;
    });
  }
      // Subscribe to changes in the isCollapsed property
     
  goToStep(step: number) {
    this.currentStep = step;
  }
  closeConfirmation(): void {
    this.showConfirmation = false;
  }
  onPolicyFormCaptured(data: any) {
    this.policyFormData = data;
    console.log('✅ Policy Info Captured:', data);
    this.goToStep(1);
  }

  onIncidentFormCaptured(data: any) {
    this.incidentFormData = data;
    console.log('✅ Incident Info Captured:', data);
    this.goToStep(2);
  }

  onUploadCompleted(data: any) {
    // this.uploadFormData = data;
    this.uploadFormData = data;
    console.log('✅ Upload Info Captured:', data);
    this.goToStep(3);
  }
// Map Selected Items to Enum Values
errorMessage: string = ''; 
  submitFnol(finalData: any) {

    console.log('📤 Submitting Final FNOL Data...');
    console.log(finalData);
    const formData = new FormData(); 
    // Explicit mapping for Loss of Use Items
  const IsTemporaryHousingCovered = this.incidentFormData.selectedLossOfUseItems.includes('TemporaryHousing') ? true : false;
  const IsMealsCovered = this.incidentFormData.selectedLossOfUseItems.includes('Meals') ? true : false;
  const IsTransportationCovered = this.incidentFormData.selectedLossOfUseItems.includes('Transportation') ? true : false;

  // Explicit mapping for Damage Items
  const IsWallsCovered = this.incidentFormData.selectedDamageItems.includes('Walls') ? true : false;
  const IsRoofCovered = this.incidentFormData.selectedDamageItems.includes('Roof') ? true : false;
  const IsElectronicsCovered = this.incidentFormData.selectedDamageItems.includes('Electronics') ? true : false;
  const IsFurnitureCovered = this.incidentFormData.selectedDamageItems.includes('Furniture') ? true : false;

  // Explicit mapping for Liability Items
  const IsBodilyInjuryCovered = this.incidentFormData.selectedLiabilityItems.includes('BodilyInjury') ? true : false;
  const IsPropertyDamageToOthersCovered = this.incidentFormData.selectedLiabilityItems.includes('PropertyDamageToOthers') ? true : false;
  const IsLegalDefenseCostsCovered = this.incidentFormData.selectedLiabilityItems.includes('LegalDefenseCosts') ? true : false;
  // ✅ Check if `uploadFormData` contains files
  const photosArray = Array.isArray(this.uploadFormData) ? this.uploadFormData : [];

  console.log("🔍 Files to Upload:", photosArray); // Debugging step

  // ✅ Append uploaded files to `FormData`
  // photosArray.forEach((photo: any) => {
  //   formData.append("uploadPhotos", photo.file, photo.file.name);  
  // });

  // console.log("📂 Debug: Final FormData Before Sending:", formData);


    const test = {
      policyId: this.policyFormData.PolicyId || '',
      expirationDate: this.policyFormData.expirationDate|| '',//in pd not in CF
      insuredName: this.policyFormData.insuredName || '',//done
      email: this.policyFormData.email || '',//done
      contactNumber: this.policyFormData.contactNumber || '',//done
      dateOfBirth: this.policyFormData.dateOfBirth || '',//consider it as filing date,add in cF
      address: '123 Elm Street', // Example; you can also extract from forms
      apartmentUnit: this.incidentFormData.apartmentUnit || '',
      coverageLimit: 50000, //this will be updated in policy itself PD fetch from there to response
      // uploadPhotos:this.uploadFormData.uploads, // Example value
      // uploadPhotos: Array.isArray(this.uploadFormData?.uploads) ? this.uploadFormData.uploads : [],
      // Make sure uploadPhotos is always an array
uploadPhotos: Array.isArray(this.uploadFormData?.uploads) 
? this.uploadFormData.uploads.filter((photo:any) => photo && typeof photo === 'string')
: [],

      // uploadPhotos: "check",
      uploadDocuments:"check", // Example value
      lossDescription: this.incidentFormData.lossDescription || '',//done
      lossLocationAddress: this.incidentFormData.lossLocationAddress || '',//done
      witnessName: 'Jane Smith', // Example static values if not part of form add it in CF
      witnessContact: '9876543210',
      witnessAddress: '456 Pine Avenue',
      damageExpense: this.incidentFormData.damageExpense,
      liabilityExpense: this.incidentFormData.liabilityExpense,
      lossExpense: this.incidentFormData.lossExpense,
      userClaimAmount: this.incidentFormData.UserClaimAmount || 0,
    isAdditionalLivingExpenseTaken:
      this.incidentFormData.incidentTypes?.loss &&
      this.incidentFormData.selectedLossOfUseItems?.length > 0,
    isPersonalBelongingsOrStructuralDamageTaken:
      this.incidentFormData.incidentTypes?.damage &&
      this.incidentFormData.selectedDamageItems?.length > 0,
    isPersonalLiabilityTaken:
      this.incidentFormData.incidentTypes?.liability &&
      this.incidentFormData.selectedLiabilityItems?.length > 0,
      // Explicit mapped values
    IsTemporaryHousingCovered,
    IsMealsCovered,
    IsTransportationCovered,
    IsWallsCovered,
    IsRoofCovered,
    IsElectronicsCovered,
    IsFurnitureCovered,
    IsBodilyInjuryCovered,
    IsPropertyDamageToOthersCovered,
    IsLegalDefenseCostsCovered,
    };
    console.log('Final Payload:', test); 
    try {
      this.claimService.CreateClaim(test); // Call the service
      console.log("yes from service");
      setTimeout(() => {
        if (this.claimService.latestClaimData) {
          // Assign the latest claim data
          this.claimDetails = this.claimService.latestClaimData.coverageAmount;
          console.log('Updated Claim Details:', this.claimDetails);
          // Extract claimId separately if needed
          this.claimId = this.claimDetails.claimId;

          console.log('Extracted Claim ID:', this.claimId);
  
          // Show confirmation modal
          this.showConfirmation = true;
        } else {
          console.error('Claim data not available yet!');
        } },1000);
    } catch (error:any) {
      console.error('Error occurred while creating the claim:', error);
    }
    // this.claimService.CreateClaim(finalData);
  }
  submitPlan(){
    this.claimService.SelectPlan(this.claimId).subscribe(d=>{
      console.log('final Submitted',d);
      this.claims=d;
      console.log('Updated Claim Details after Plan Submission:', this.claimDetails);
      
    })
  }
  async downloadPdf(): Promise<void> {
    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.getElementById('claim-preview-content');
    if (element) {
      html2pdf()
        .set({
          margin: 0.5,
          filename: this.claimId + '_ClaimSummary.pdf',
          html2canvas: { scale: 2 },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        })
        .from(element)
        .save();
    }
  }
}
