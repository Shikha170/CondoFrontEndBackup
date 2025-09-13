import { Injectable } from '@angular/core';
import { PolicyInfo } from '../Interface/IPolicyInfo';

@Injectable({
  providedIn: 'root'
})
export class PolicyInfoService {
  private policyData: PolicyInfo = {
    policyNumber: '',
    reportedDate: '',
    policyHolderName: '',
    effectiveDate: '',
    expirationDate: '',
    email: '',
    contactNumber: ''
  };

  // Getter for form data
  getPolicyInfo(): PolicyInfo {
    return this.policyData;
  }

  // Setter for form data
  setPolicyInfo(data: PolicyInfo): void {
    this.policyData = { ...data };
  }

  // Clear data if needed
  clearPolicyInfo(): void {
    this.policyData = {
      policyNumber: '',
      reportedDate: '',
      policyHolderName: '',
      effectiveDate: '',
      expirationDate: '',
      email: '',
      contactNumber: ''
    };
  }
}
