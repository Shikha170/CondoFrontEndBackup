import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
export interface ImgData {
  name: string;
  img: File;
}

@Injectable({
  providedIn: 'root'
})
export class ClaimserviceService {

  constructor(private http:HttpClient) {  }
  claims={
    userId: "D40E75B2-BF6A-4AA9-BB0C-A8EB58A4C15E",
    policyId: "2DBFF5F9-DC7C-418C-9416-D402ABC58CD7",
    insuredName: "John Doe",
    email: "john.doe@example.com",
    contactNumber: "1234567890",
    address: "123 Elm Street",
    apartmentUnit: "Unit 5A",
    dateOfBirth: "1985-07-20",
    coverageLimit: 50000,
    uploadPhotos: "url-to-photo",
    uploadDocuments: "url-to-document",
    lossDescription: "Fire damage to kitchen",
    lossLocationAddress: "Kitchen area",
    witnessName: "Jane Smith",
    witnessContact: "9876543210",
    witnessAddress: "456 Pine Avenue",
    userClaimAmount: 10000,
    isAdditionalLivingExpenseTaken: true,
    isPersonalBelongingsOrStructuralDamageTaken: true,
    isPersonalLiabilityTaken: false
  }
  latestClaimData: any = {};
  // CreateClaim(test:any){
  //   const url="http://localhost:5158/api/Claim/CreateClaim";
  //   const claim={
  //     policyId:test.policyId,
  //     insuredName: test.insuredName,//done
  //     email: test.email,//done
  //     contactNumber: test.contactNumber,//done
  //     address: test.address,//checking4,coming as losslocation
  //     dateOfBirth:test.dateOfBirth,//consider it as effective date,yes change it further,checking4//done
  //     apartmentUnit: test.apartmentUnit,//checking4,done
  //     expirationDate:test.expirationDate,//checking4,ont response coning(include it in res to check is it valid or not)
  //     coverageLimit: test.coverageLimit,//checking3,why it is showing zero check
  //     // uploadPhotos: "file:///C:/Users/int425/OneDrive%20-%20Xceedance%20Consulting%20India%20Private%20Ltd/Desktop/CondoFinal/condo-proj/public/download.jpg",
  //     uploadPhotos: test.uploadPhotos,

  //     uploadDocuments: "file:///C:/Users/int425/Downloads/undefined_ClaimSummary.pdf",
  //     lossDescription: test.lossDescription,
  //     lossLocationAddress: test.lossLocationAddress,//cheking3
  //     witnessName: test.witnessName,//checking1,cant assign cause we have to fill untill it wil be null
  //     witnessContact: "9876543210",
  //     witnessAddress: "456 Pine Avenue",
  //     damageExpense: test.damageExpense,
  //     liabilityExpense: test.liabilityExpense,
  //     lossExpense: test.lossExpense,
  //     userClaimAmount: test.claimAmount,//checking3 not gone there in db//check5
  //     isAdditionalLivingExpenseTaken: test.isAdditionalLivingExpenseTaken,//done
  //     isPersonalBelongingsOrStructuralDamageTaken: test.isPersonalBelongingsOrStructuralDamageTaken,//done
  //     isPersonalLiabilityTaken: test.isPersonalLiabilityTaken,//done
  //     selectedAdditionalLivingExpense: test.selectedAdditionalLivingExpense,
  //     selectedBelongingsOrDamage: test.selectedBelongingsOrDamage,
  //     selectedLiability: test.selectedLiability,
  //     IsTemporaryHousingCovered:test.IsTemporaryHousingCovered,
  //     IsMealsCovered:test.IsMealsCovered,
  //     IsTransportationCovered:test.IsTransportationCovered,
  //     IsWallsCovered:test.IsWallsCovered,
  //     IsRoofCovered:test.IsRoofCovered,
  //     IsElectronicsCovered:test.IsElectronicsCovered,
  //     IsFurnitureCovered:test.IsFurnitureCovered,
  //     IsBodilyInjuryCovered:test.IsBodilyInjuryCovered,
  //     IsPropertyDamageToOthersCovered:test.IsPropertyDamageToOthersCovered,
  //     IsLegalDefenseCostsCovered:test.IsLegalDefenseCostsCovered,

  //   }
  //   // console.log(claim)
  //   this.http.post(url,claim,{
  //     withCredentials:true
  //   }).subscribe(data=>{
  //     console.log("CreateClaim Response:",data);
  //     this.latestClaimData = data;
  //     console.log("claim Id", this.latestClaimData.coverageAmount.claimId);
  //   });
  // }
  CreateClaim(test: any): void {
    const url = "http://localhost:5158/api/Claim/CreateClaim";
    
    // Send the data directly without transformation - match Postman exactly
    const claim = {
      policyId: test.policyId,
      insuredName: test.insuredName,
      email: test.email,
      contactNumber: test.contactNumber,
      apartmentUnit: test.apartmentUnit,
      expirationDate: test.expirationDate,
      filingDate: test.filingDate,
      lossDescription: test.lossDescription,
      lossLocationAddress: test.lossLocationAddress,
      claimStatus: test.claimStatus,
      uploadPhotos: test.uploadPhotos,
      uploadDocuments: test.uploadDocuments,
      witnessName: test.witnessName,
      witnessContact: test.witnessContact,
      witnessAddress: test.witnessAddress,
      userClaimAmount: test.userClaimAmount,
      damageExpense: test.damageExpense,
      liabilityExpense: test.liabilityExpense,
      lossExpense: test.lossExpense,
      isAdditionalLivingExpenseTaken: test.isAdditionalLivingExpenseTaken,
      isPersonalBelongingsOrStructuralDamageTaken: test.isPersonalBelongingsOrStructuralDamageTaken,
      isPersonalLiabilityTaken: test.isPersonalLiabilityTaken,
      IsTemporaryHousingCovered: test.IsTemporaryHousingCovered,
      IsMealsCovered: test.IsMealsCovered,
      IsTransportationCovered: test.IsTransportationCovered,
      IsWallsCovered: test.IsWallsCovered,
      IsRoofCovered: test.IsRoofCovered,
      IsElectronicsCovered: test.IsElectronicsCovered,
      IsFurnitureCovered: test.IsFurnitureCovered,
      IsBodilyInjuryCovered: test.IsBodilyInjuryCovered,
      IsPropertyDamageToOthersCovered: test.IsPropertyDamageToOthersCovered,
      IsLegalDefenseCostsCovered: test.IsLegalDefenseCostsCovered,
    };
  
    console.log(" Sending this data to backend:", JSON.stringify(claim, null, 2));
  
    this.http.post(url, claim, {
      withCredentials: true
    }).subscribe({
      next: (data) => {
        console.log("✅ CreateClaim Response:", data);
        this.latestClaimData = data;
        console.log("✅ claim Id", this.latestClaimData.coverageAmount.claimId);
      },
      error: (error) => {
        console.error("❌ Error creating claim:", error);
        console.error("❌ Error status:", error.status);
        console.error("❌ Error message:", error.message);
        console.error("❌ Error details:", error.error);
        this.latestClaimData = null;
      }
    });
  }

  GetClaims():Observable<any>{
    const url="http://localhost:5158/api/User/GetClaims"
    return this.http.get(url,{withCredentials:true})
  }

  ValidatePolicy(policyId: string): Observable<any> {
    const url = `http://localhost:5158/api/Claim/ValidatePolicy/${policyId}`;
    return this.http.get(url, { withCredentials: true });
  }
  SelectPlan(Id:any):Observable<any>{
    const url=`http://localhost:5158/api/Claim/selectPlan/${this.latestClaimData.coverageAmount.claimId}`
    return this.http.get<any>(url,{withCredentials:true}).pipe(
      catchError(error=>{
        console.error("API error:",error);
        return throwError(()=>error);
      })
    );
  }

  GetAllClaims(){
    const url = "http://localhost:5158/api/Claim/getAllclaims";
    return this.http.get(url , {withCredentials:true});
  }
  getByClaimId(id: string): Observable<any> {
    const url=`http://localhost:5158/api/Claim/getByClaimId/${id}`
    return this.http.get<any>(url ,{withCredentials :true}).pipe(
      catchError(error => {
        console.error("API error:", error);
        return throwError(() => error);
      })
    );
  }


  UpdateClaim(data :any){
    enum Status{
      Pending,
      Approved,
      Declined,
    }
    const url  = "http://localhost:5158/api/Claim/AdjusterUpdate"
    const stat = Object.keys(Status).find(key => Status [key as keyof typeof Status] === data.claimStatus);

    const going  = {
      claimId :data.claimId,
      claimStatus : stat,
      claimAmount :data.claimAmount
    }
     return this.http.post(url , going  , {withCredentials :true})
  }
  

  DeleteClaim(Id:any){
    
    const url  = `http://localhost:5158/api/Claim/deleteClaim/${Id}`
     return this.http.get(url , { responseType:"text",withCredentials :true});
  }


  GetYourNotification(){
    const url  = `http://localhost:5158/api/Notification/GetYouNotification`
    return this.http.get(url , {withCredentials:true});
  }


  GetAllNotification(){
    const url  = `http://localhost:5158/api/Notification/GetAllNotifications`
    return this.http.get(url , {withCredentials:true});
  }


  ReadNotification(Id:any){
    const url  = `http://localhost:5158/api/Notification/read/${Id}`
    return this.http.get(url , {withCredentials:true});
  }
  upload(img: ImgData) {
    const formData = new FormData();
    formData.append('Img', img.img); // Attach the file
    formData.append('FileName', img.name);
    return this.http.post("http://localhost:5158/api/Media", formData);
  }


}
