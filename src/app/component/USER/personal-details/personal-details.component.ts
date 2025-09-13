import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { ButtonModule } from 'primeng/button'; 
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-personal-details',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,ButtonModule,InputTextModule],
  templateUrl: './personal-details.component.html',
  styleUrl: './personal-details.component.css'
})
export class PersonalDetailsComponent {

}
