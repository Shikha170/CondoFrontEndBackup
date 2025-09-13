export interface CondoClaim {
    policyNo: string;                // Policy Number
    insuredName: string;             // Name of the Insured
    city: string;                    // City
    address: string;                 // Address
    zip: string;                     // ZIP Code
    dateTimeOfLoss: Date;            // Date and Time of Loss
    effectiveDate: Date;             // Effective Date
    expirationDate: Date;            // Expiration Date
    aptUnit: string;                 // Apartment/Unit
    insuredFirstName: string;        // Insured's First Name
    insuredLastName: string;         // Insured's Last Name
    contactNo: string;               // Contact Number
    alternateContactNo: string;      // Alternate Contact Number
    dateOfBirth: Date;               // Insured's Date of Birth
    descOfLoss: string;              // Description of Loss
    witnessName: string;             // Witness Name
    witnessAddress: string;          // Witness Address
    emerDescription: string;         // Emergency Description
    emergencyDocument: string;       // Emergency Document
    uploadPhotos: string[];          // Uploaded Photos (URLs)
    uploadDocuments: string[];       // Uploaded Documents (URLs)
  }
  