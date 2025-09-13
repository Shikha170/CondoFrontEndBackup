import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { ButtonModule } from 'primeng/button'; 
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-legal-compliance',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,ButtonModule,InputTextModule],
  templateUrl: './legal-compliance.component.html',
  styleUrl: './legal-compliance.component.css'
})
export class LegalComplianceComponent {

}
