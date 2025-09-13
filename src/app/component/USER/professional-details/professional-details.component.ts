import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { ButtonModule } from 'primeng/button'; 
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-professional-details',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,ButtonModule,InputTextModule],
  templateUrl: './professional-details.component.html',
  styleUrl: './professional-details.component.css'
})
export class ProfessionalDetailsComponent {

}
