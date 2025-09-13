import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DialogModule } from 'primeng/dialog';
import { ClaimserviceService } from '../Service/claimservice.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-table-details',
  imports: [CommonModule,
    DialogModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    RouterLink],
  templateUrl: './table-details.component.html',
  styleUrl: './table-details.component.css'
})
export class TableDetailsComponent {
  @Input() selectedQuote: any;
  status: any = null;
 
  constructor(
    private route: ActivatedRoute,
    private quote: ClaimserviceService,
    private router: Router
  ) {}
  displayModal: boolean = false;
  apiData:any=null
  quoteId :any = null;
  ngOnInit(){
     this.route.queryParams.subscribe(d=>{
      this.quoteId = d["Id"];
      console.log(this.quoteId);
     })
     this.quote.getByClaimId(this.quoteId).subscribe(d=>{
      this.apiData =  d;
     })
     
  }
  closeDialog(): void {
    this.router.navigate(['/underwriterTable']);
    // Logic for closing the dialog
   
  }
 
  // Format date string for display
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
 
  editQuote() {
    this.displayModal = true;
  }
 
  deleteQuote() {
    console.log('Delete Quote');
    // Add delete functionality
  }
 
//  
 
 
//   saveQuote() {
//     enum Status {
//       Quoted = "Quoted",
//       Declined = "Declined",
//       Bind = "Bind",
//     }
//       console.log(this.apiData.status)
//       const conss = Status[this.apiData.status as keyof typeof Status];
 
//     console.log('Updated Coverage Amount:', this.apiData.coverageAmount);
//     console.log('Updated Status:', this.apiData.status);
//     const user = {
//       quoteId: this.apiData.quoteId,
//       status : conss,
//       // status:this.apiData.status,
//       finalCoverage :this.apiData.finalCoverage,
//       finalPremium :this.apiData.finalPremium
//     };
//     console.log(user);
//     this.quote.UpdateQuote(user).subscribe(d=>{
//       console.log(d);
 
//     });
//     this.displayModal = false;
// }
 
 
}
