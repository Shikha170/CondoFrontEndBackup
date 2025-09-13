
import { Component, OnInit,CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table'; // Import PrimeNG TableModule
import { CommonComponent } from '../common copy/common.component';
import { SharedService } from '../shared.service';
import { CommonModule } from '@angular/common';
import { Router,RouterLink } from '@angular/router';
import { ClaimserviceService } from '../Service/claimservice.service';
import { ActivatedRoute } from '@angular/router';
import { Dialog } from 'primeng/dialog';

@Component({
  selector: 'app-details-adj',
  imports: [CommonComponent,ButtonModule,TableModule,FormsModule,CommonComponent,CommonModule,RouterLink,Dialog],
  templateUrl: './details-adj.component.html',
  styleUrl: './details-adj.component.css'
})
export class DetailsAdjComponent {
  isCollapsed: boolean = true;
  claimData: any = {}; 
  brokerFees: number = 0;
 
 
  constructor(private sharedService: SharedService,private claim:ClaimserviceService,private route: ActivatedRoute) {
      // Subscribe to changes in the isCollapsed property
      }
  ngOnInit():void { 

    this.sharedService.isCollapsed$.subscribe(value => {
      this.isCollapsed = value;
    });
    const quoteId = this.route.snapshot.paramMap.get('id');
    if (quoteId) {
      this.fetchClaimDetails(quoteId);
    }
  }

  getSubtotal(claim: any): number {
    if (!claim) return 0;
    return (claim.damageExpense || 0) + (claim.lossExpense || 0) + (claim.liabilityExpense || 0);
  }
  
  getTotalClaimAmount(claim: any): number {
    if (!claim) return 0;
    const subtotal = this.getSubtotal(claim);
    const deductible = claim.deductible || 0;
    const expenseReserve = claim.expenseReserve || 0;
    return subtotal - deductible - expenseReserve;
  }
  fetchClaimDetails(claimId: string):void{
    this.claim.getByClaimId(claimId).subscribe(
      (data) => {
        this.claimData = data;
        this.brokerFees = this.claimData.grossRevenue * 0.1;
        console.log('Claim Data:', this.claimData);
        console.log('Upload Photos:', this.claimData.uploadPhotos);
  if (this.claimData.uploadPhotos) {
    this.claimData.uploadPhotos.forEach((photo: any, index: any) => {
      console.log(`Photo ${index}:`, photo);
      console.log(`Full URL: http://localhost:5158/${photo}`);
    });
  }
      },
      (error) => {
        console.error('Error fetching quote details:', error);
      }
    );
  }
 
  onImageError(event: any, photo: string) {
    console.error('Image failed to load:', photo, 'URL:', event.target.src);
  }
  
  onImageLoad(event: any, photo: string) {
    console.log('Image loaded successfully:', photo, 'URL:', event.target.src);
  }
  
  deleteClaim() {
    console.log('Delete Quote');
  }
  displayModal: boolean = false;

saveClaim() {
    console.log('Updated Coverage Amount:', this.claimData.coverageAmount);
    console.log('Updated Status:', this.claimData.status);
    // this.claim.
    // Add logic to update the quote details via the backend
    const user = {
      claimId: this.claimData.claimId,
      claimStatus : this.claimData.status,
      claimAmount :this.claimData.claimAmount
    }
    this.claim.UpdateClaim(user).subscribe(d=>{
      console.log(d);
    });
    this.displayModal = false; 
}
editClaim() {
  this.displayModal = true;
}
}
