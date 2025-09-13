import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-fnol-incident-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './fnol-incident-details.component.html',
  styleUrls: ['./fnol-incident-details.component.css']
})
export class FnolIncidentDetailsComponent implements OnInit {
  @Input() initialData: any;
  @Output() prev = new EventEmitter<void>();
  @Output() formData = new EventEmitter<any>();

  showFollowUp = false;

  // Form-bound fields
  // date: string = '';
  // time: string = '';
  lossDescription:string='';
  apartmentUnit:string='';
  lossLocationAddress: string = '';

  // Incident types
  incidentTypes = {
    damage: false,
    liability: false,
    loss: false
  };

  // Dropdown Options
  damageItemOptions: string[] = [
    'Walls',        
    'Roof',           
    'Electronics',  
    'Furniture'
  ];
  liabilityItemOptions: string[] = [
    'BodilyInjury',          
    'PropertyDamageToOthers',
    'LegalDefenseCosts'  
  ];
  lossOfUseOptions: string[] = [
    'TemporaryHousing',  
    'Meals',
    'Transportation',  
  ];

  // Selected tags
  selectedDamageItems: string[] = [];
  selectedLiabilityItems: string[] = [];
  selectedLossOfUseItems: string[] = [];

  // Follow-up fields
  affectedPersonName: string = '';
  affectedPersonContact: string = '';
  requiredMedical: string = '';
  estimatedClaim: string = '';
  damageExpense: number = 0;
  liabilityExpense: number = 0;
  lossExpense: number = 0;

  // Follow-up notes
  damageNotes: string = '';
  liabilityImpact: string = '';
  lossNotes: string = '';
  userClaimAmount: any=''

  ngOnInit(): void {
    if (this.initialData) {
      const d = this.initialData;
      // this.date = d.date || '';
      // this.time = d.time || '';
      this.apartmentUnit=d.apartmentUnit || '';
      this.lossLocationAddress = d.lossLocationAddress || '';
      // this.insuredPresent = d.insuredPresent ?? null;
      this.lossDescription = d.lossDescription || '';
      this.incidentTypes = d.incidentTypes || { damage: false, liability: false, loss: false };
      this.selectedDamageItems = d.selectedDamageItems || [];
      this.selectedLiabilityItems = d.selectedLiabilityItems || [];
      this.selectedLossOfUseItems = d.selectedLossOfUseItems || [];
      this.affectedPersonName = d.affectedPersonName || '';
      this.affectedPersonContact = d.affectedPersonContact || '';
      this.requiredMedical = d.requiredMedical || '';
      this.estimatedClaim = d.estimatedClaim || '';
      this.damageExpense = d.damageExpense || 0;
      this.liabilityExpense = d.liabilityExpense || 0;
      this.lossExpense = d.lossExpense || 0;
      this.damageNotes = d.damageNotes || '';
      this.liabilityImpact = d.liabilityImpact || '';
      this.lossNotes = d.lossNotes || '';
      
    }
  }

  getTotalExpense(): number {
    return this.userClaimAmount = (
      (this.incidentTypes.damage ? this.damageExpense || 0 : 0) +
      (this.incidentTypes.liability ? this.liabilityExpense || 0 : 0) +
      (this.incidentTypes.loss ? this.lossExpense || 0 : 0)
    );
  }

  // Mark all form controls as touched and reveal follow-up section
  revealFollowUp(form: NgForm) {
    Object.values(form.controls).forEach(control => control.markAsTouched());
    if (form.valid) {
      this.showFollowUp = true;
      setTimeout(() => {
        const followUpEl = document.querySelector('.followup-slide');
        if (followUpEl) followUpEl.scrollTop = 0;
      }, 50);
    }
  }

  // Check follow-up form validity manually
  followUpIsValid(): boolean {
    const damageValid =
      !this.incidentTypes.damage ||
      (this.selectedDamageItems.length > 0 && this.damageNotes.trim() !== '');

    const liabilityValid =
      !this.incidentTypes.liability ||
      (
        this.selectedLiabilityItems.length > 0
        // this.affectedPersonName.trim() !== '' &&
        // this.affectedPersonContact.trim() !== '' &&
        // this.requiredMedical.trim() !== '' &&
        // this.estimatedClaim.trim() !== '' &&
        // this.liabilityImpact.trim() !== ''
      );

    const lossValid =
      !this.incidentTypes.loss ||
      (this.selectedLossOfUseItems.length > 0 && this.lossNotes.trim() !== '');

    return damageValid && liabilityValid && lossValid;
  }
  
 
   


  // nextStep() {
  //   const fullIncidentData = {
  //     // date: this.date,
  //     // time: this.time,
  //     apartmentUnit:this.apartmentUnit,
  //     lossLocationAddress: this.lossLocationAddress,
  //     // insuredPresent: this.insuredPresent,
  //     lossDescription: this.lossDescription,
  //     incidentTypes: this.incidentTypes,
  //     selectedDamageItems: this.selectedDamageItems,
  //     selectedLiabilityItems: this.selectedLiabilityItems,
  //     selectedLossOfUseItems: this.selectedLossOfUseItems,
  //     // affectedPersonName: this.affectedPersonName,
  //     // affectedPersonContact: this.affectedPersonContact,
  //     // requiredMedical: this.requiredMedical,
  //     estimatedClaim: this.estimatedClaim,
  //     damageExpense: this.damageExpense,
  //     liabilityExpense: this.liabilityExpense,
  //     lossExpense: this.lossExpense,
  //     damageNotes: this.damageNotes,
  //     liabilityImpact: this.liabilityImpact,
  //     lossNotes: this.lossNotes,
  //     LossAdd:this.LossAdd,
  //     LossBelo:this.LossBelo,
  //     LossCat:this.LossCat,
  //     UserClaimAmount :this.userClaimAmount
  //   };
  //   this.formData.emit(fullIncidentData);
  // }
  nextStep() {
    this.formData.emit({
      apartmentUnit: this.apartmentUnit,
      lossLocationAddress: this.lossLocationAddress,
      lossDescription: this.lossDescription,
      incidentTypes: this.incidentTypes,
      selectedDamageItems: this.selectedDamageItems,
      selectedLiabilityItems: this.selectedLiabilityItems,
      selectedLossOfUseItems: this.selectedLossOfUseItems,
      estimatedClaim: this.estimatedClaim,
      damageExpense: this.damageExpense,
      liabilityExpense: this.liabilityExpense,
      lossExpense: this.lossExpense,
      damageNotes: this.damageNotes,
      liabilityImpact: this.liabilityImpact,
      lossNotes: this.lossNotes,
      UserClaimAmount: this.userClaimAmount,
    });
  }
  

  prevStep() {
    this.prev.emit();
  }

  addType(type: string, list: string[]): void {
    if (type && !list.includes(type)) list.push(type);
  }

  removeType(type: string, list: string[]): void {
    const index = list.indexOf(type);
    if (index > -1) list.splice(index, 1);
  }
}
