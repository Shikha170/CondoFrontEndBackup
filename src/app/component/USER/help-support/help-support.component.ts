import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { ButtonModule } from 'primeng/button'; 
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-help-support',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,ButtonModule,InputTextModule],
  templateUrl: './help-support.component.html',
  styleUrl: './help-support.component.css'
})
export class HelpSupportComponent {

}
