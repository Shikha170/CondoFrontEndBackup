import { Component, OnInit,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Table } from 'primeng/table';
import { Customer,Representative } from '../Interface/IClient';
import { CustomerService } from '../Service/client.service';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectModule } from 'primeng/select';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ClaimserviceService } from '../Service/claimservice.service';
import { SharedService } from '../shared.service';
import { CommonComponent } from '../common/common.component';
@Component({
  selector: 'app-table-list2',
  imports: [CommonComponent,DialogModule,ButtonModule,FormsModule,TagModule,IconFieldModule,InputIconModule,InputTextModule,MultiSelectModule,SelectModule,CommonModule,TableModule],
  templateUrl: './table-list2.component.html',
  styleUrl: './table-list2.component.css',
  standalone: true,
  providers: [CustomerService,ConfirmationService,MessageService],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class TableList2Component implements OnInit{
  tableList :any = []
  customers!: Customer[];
  dialogVisible: boolean = false;
    selectedQuote:any=null;
    selectedStatus: string = '';
   Status!: any[];
   selectedClaim: any; // Store selected claim for the dialog
   deleteDialogVisible: boolean = false; // Toggle visibility of delete dialog
visible:boolean=false;
    loading: boolean = true;
    value: string = '';
    activityValues: number[] = [0, 100];
    isCollapsed: boolean = true;
    constructor(private sharedService: SharedService,private customerService: CustomerService,private confirmationService: ConfirmationService, private messageService: MessageService , private claim :ClaimserviceService) {
       // Subscribe to changes in the isCollapsed property
    this.sharedService.isCollapsed$.subscribe(value => {
      this.isCollapsed = value;
    });
    }
    ngOnInit() {
      try {
        this.claim.GetClaims().subscribe(d=>{
          this.tableList = d;
          console.log(d);
          this.updateCounts2(this.tableList);
        })
      } catch (error) {
        console.log(error);
      }
      
        this.customerService.getCustomersLarge().then((customers) => {
            this.customers = customers;
            this.loading = false;

           
            this.customers.forEach((customer) => {
              customer.date = new Date(customer.date).toISOString(); 
          });
        });

    

        this.Status = [
            { label: 'Unqualified', value: 'unqualified' },
            { label: 'Qualified', value: 'qualified' },
            { label: 'New', value: 'new' },
            { label: 'Negotiation', value: 'negotiation' },
            { label: 'Renewal', value: 'renewal' },
            { label: 'Proposal', value: 'proposal' }
        ];
    }

    clear(table: Table) {
        table.clear();
    }
    
    handleFilterGlobal(event: Event, dt: any): void {
      const inputValue = (event.target as HTMLInputElement).value;
      dt.filterGlobal(inputValue, 'contains');
  }
//   showDialog() {
//     this.dialogVisible = true;
// }
    getSeverity(status: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' | undefined {
      switch (status) {
          case 'unqualified':
              return 'danger';
          case 'qualified':
              return 'success';
          case 'new':
              return 'info';
          case 'negotiation':
              return 'warn';
          case 'renewal':
              return 'secondary';
          default:
              return undefined; // Ensure all paths return a value
      }
  }


// Event Handlers
printClaim() {
  console.log('Print Claim Clicked');
}

editClaim() {
  console.log('Edit Claim Clicked');
}

deleteClaim(Id:any) {
  this.claim.DeleteClaim(Id).subscribe(d=>{
    console.log(d);
  })
  console.log('Delete Claim');
  location.reload();
}
showDeleteDialog(claim: any): void {
  this.selectedClaim = claim;
  this.deleteDialogVisible = true;
}

// Close the dialog
closeDeleteDialog(): void {
  this.deleteDialogVisible = false;
  this.selectedClaim = null;
}
goBack() {
  console.log('Back Button Clicked');
}

viewDocument() {
  console.log('View Document Clicked');
}
showDialog(customer: any): void {
  this.selectedClaim = { ...customer }; 
  console.log("Selected Customer Details:", this.selectedClaim); 
  this.visible = true;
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
updateCounts2(claims: any[]) {
  const acceptedCount2 = claims.filter((claim) => claim.claimStatus === 'Approved').length;
  const rejectedCount2 = claims.filter((claim) => claim.claimStatus === 'Declined').length;
  const pendingCount2 = claims.filter((claim) => claim.claimStatus === 'Pending').length;

  // Update counts in the shared service
  this.sharedService.setAcceptedCount2(acceptedCount2);
  this.sharedService.setRejectedCount2(rejectedCount2);
  this.sharedService.setPendingCount2(pendingCount2);
}
}




