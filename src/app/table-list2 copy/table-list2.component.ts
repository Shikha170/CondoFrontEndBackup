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
import { CommonComponent } from '../common copy/common.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-table-list2',
  imports: [CommonComponent,DialogModule,ButtonModule,FormsModule,TagModule,IconFieldModule,InputIconModule,InputTextModule,MultiSelectModule,SelectModule,CommonModule,TableModule],
  templateUrl: './table-list2.component.html',
  styleUrl: './table-list2.component.css',
  standalone: true,
  providers: [CustomerService,ConfirmationService,MessageService],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 
})
export class TableList2Component2 implements OnInit{
  tableList :any = []
  customers!: Customer[];
  dialogVisible: boolean = false;
    selectedQuote:any=null;
    selectedStatus: string = '';
   Status!: any[];
visible:boolean=false;
    loading: boolean = true;
    value: string = '';
    activityValues: number[] = [0, 100];
    isCollapsed: boolean = true;
    acceptedCount: number = 0;
rejectedCount: number = 0;
pendingCount: number = 0;
    constructor(private router:Router,private sharedService: SharedService,private customerService: CustomerService,private confirmationService: ConfirmationService, private messageService: MessageService , private claim :ClaimserviceService) {
       // Subscribe to changes in the isCollapsed property
    this.sharedService.isCollapsed$.subscribe(value => {
      this.isCollapsed = value;
    });
    }
    ngOnInit() {
      try {
        this.claim.GetAllClaims().subscribe(d=>{
          this.tableList = d;
          console.log(d);
          this.updateCounts(this.tableList);
  //         this.acceptedCount = this.tableList.filter((claim: any) => claim.claimStatus === 'Approved').length;
  // this.rejectedCount = this.tableList.filter((claim: any) => claim.claimStatus === 'Declined').length;
  // this.pendingCount = this.tableList.filter((claim: any) => claim.claimStatus === 'Pending').length;

    // // Log the counts for debugging purposes
    // console.log('Accepted Count:', this.acceptedCount);
    // console.log('Rejected Count:', this.rejectedCount);
    // console.log('Pending Count:', this.pendingCount);
    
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

  // Method to update counts based on filtered claim statuses
  updateCounts(claims: any[]) {
    const acceptedCount = claims.filter((claim) => claim.claimStatus === 'Approved').length;
    const rejectedCount = claims.filter((claim) => claim.claimStatus === 'Declined').length;
    const pendingCount = claims.filter((claim) => claim.claimStatus === 'Pending').length;

    // Update counts in the shared service
    this.sharedService.setAcceptedCount(acceptedCount);
    this.sharedService.setRejectedCount(rejectedCount);
    this.sharedService.setPendingCount(pendingCount);
  }
// Event Handlers
printClaim() {
  console.log('Print Claim Clicked');
}

editClaim() {
  console.log('Edit Claim Clicked');

}

deleteClaim() {
  console.log('Delete Claim Clicked');
}
viewClaim(claimId: string): void {
  this.router.navigate(['/detail-adj',claimId]); 
}
goBack() {
  console.log('Back Button Clicked');
}

viewDocument() {
  console.log('View Document Clicked');
}
showDialog(customer: any): void {
  this.selectedQuote = { ...customer }; // ✅ Cloning the object
  console.log("Selected Customer Details:", this.selectedQuote); // ✅ Debugging
  this.visible = true; // ✅ Show the dialog
}
//for dialog box
confirm2(event: Event) {
    this.confirmationService.confirm({
        target: event.target as EventTarget,
        message: 'Do you want to delete this record?',
        header: 'Danger Zone',
        icon: 'pi pi-info-circle',
        rejectLabel: 'Cancel',
        rejectButtonProps: {
            label: 'Cancel',
            severity: 'secondary',
            outlined: true,
        },
        acceptButtonProps: {
            label: 'Delete',
            severity: 'danger',
        },

        accept: () => {
            this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted' });
        },
        reject: () => {
            this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
        },
    });
}
}
