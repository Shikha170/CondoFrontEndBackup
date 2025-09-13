import { Component , OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table'; // Import PrimeNG TableModule
import { CommonComponent } from '../common/common.component';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { UserDetailComponent } from '../user-detail/user-detail.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ButtonModule,TableModule,FormsModule,CommonComponent,DashboardComponent,UserDetailComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
// Claim Number
claimNumber: string = '12345';

// Profile Picture URL
profilePictureUrl: string = '/assets/users5.png';

// Client Information
clientInfo = {
  name: 'John Doe',
  gender: 'Male',
  email: 'john.doe@example.com',
  birthday: '01/01/1980',
  contact: '+1234567890',
  address: '123 Main St, City, Country',
};

// Claim Information
claimInfo = {
  refCode: 'REF12345',
  policyDocument: 'PolicyDocument.pdf',
  category: 'Condo Insurance',
  registrationDate: '01/02/2025',
  expirationDate: '01/02/2030',
  duration: '5 Years',
  status: 'Active',
  cost: '$10,000',
  lossDetail: 'Water Damage to Property',
};


// Payment Details
paymentDetails = [
  {
    line: 1,
    reserveLoss: '$5,000',
    reserveExpense: '$2,000',
    amountToPay: '$7,000',
  },
  {
    line: 2,
    reserveLoss: '$3,000',
    reserveExpense: '$1,500',
    amountToPay: '$4,500',
  },
];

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

goBack() {
  console.log('Back Button Clicked');
}

viewDocument() {
  console.log('View Document Clicked');
}
}
