import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FormsModule,CommonModule,ToastModule,ConfirmDialog,ReactiveFormsModule],
  templateUrl: './app.component.html',
  providers: [ConfirmationService, MessageService],
  styleUrl: './app.component.css',
 
  
})
export class AppComponent {

  constructor(private confirmationService: ConfirmationService, private messageService: MessageService,) {}
  title = 'condo-proj';
  
}
