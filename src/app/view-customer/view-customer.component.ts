import { Component } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { fa1 } from '@fortawesome/free-solid-svg-icons';
import { Timeline } from 'primeng/timeline';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Status } from '../Interface/status';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { FloatLabelModule } from "primeng/floatlabel"
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
 
@Component({
  selector: 'app-view-customer',
  imports: [TabsModule,CommonModule,FontAwesomeModule,Timeline,CardModule,ButtonModule,DialogModule,TagModule,FloatLabelModule,InputTextModule,FormsModule,TextareaModule],
  templateUrl: './view-customer.component.html',
  styleUrl: './view-customer.component.css'
})
export class ViewCustomerComponent {
  one= fa1;
  visible: boolean = false;
  value1: string | undefined;
  value2: string | undefined;
 
 
  showDialog() {
      this.visible = true;
  }
  previewDocument() {
    // Open the dummy document in a new tab
    console.log('Function called with filePath:');
    const dummyDocumentURL = "https://customers.usli.com/sites/dapps/Dapp_SpecifiedProfessions_Professional_Liability.pdf";
    window.open(dummyDocumentURL, "_blank");
  }
  // Dummy document URL for preview
  readonly dummyDocumentURL: string = "https://customers.usli.com/sites/dapps/Dapp_SpecifiedProfessions_Professional_Liability.pdf";
 
  // Function to open modal and set iframe src
  openModal(filePath: string): void {
    const iframe = document.getElementById('documentPreview') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = this.dummyDocumentURL; // Set the iframe's src dynamically
    }
 
    const modal = document.getElementById('documentModal');
    if (modal) {
      modal.classList.add('show'); // Add 'show' class to display modal
      modal.style.display = 'block'; // Make modal visible
    }
  }
 
  // Function to close the modal
  closeModal(): void {
    const modal = document.getElementById('documentModal');
    if (modal) {
      modal.classList.remove('show'); // Remove 'show' class to hide modal
      modal.style.display = 'none'; // Hide modal
    }
  }
  events: Status[];
 
    constructor() {
        this.events = [
            { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
            { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7', },
            { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
         
        ];
    }
}
