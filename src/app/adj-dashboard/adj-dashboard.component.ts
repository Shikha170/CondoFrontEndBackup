
import { Component, ViewChild,Input } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SharedService } from '../shared.service';
import { CommonComponent } from '../common copy/common.component';
import { AuthserviceService } from '../Service/authservice.service';

@Component({
  selector: 'app-adj-dashboard',
  imports: [CommonComponent,DrawerModule, ButtonModule, RippleModule, AvatarModule,CommonModule,FormsModule,RouterLink],
  standalone:true,
  templateUrl: './adj-dashboard.component.html',
  styleUrl: './adj-dashboard.component.css'
})
export class AdjDashboardComponent {
  isCollapsed: boolean = true;
  selectedUser :any = null;
  acceptedCount: number = 0;
  rejectedCount: number = 0;
  pendingCount: number = 0;
    constructor(private sharedService: SharedService,private auth :AuthserviceService) {
      // Subscribe to changes in the isCollapsed property
      this.sharedService.isCollapsed$.subscribe(value => {
        this.isCollapsed = value;
      });
    }
    ngOnInit() {
      this.auth.getCurrent().subscribe(d => {
        this.selectedUser = d;
        console.log(d);
        this.sharedService.acceptedCount$.subscribe((count) => {
          this.acceptedCount = count;
        });
    
        this.sharedService.rejectedCount$.subscribe((count) => {
          this.rejectedCount = count;
        });
    
        this.sharedService.pendingCount$.subscribe((count) => {
          this.pendingCount = count;
        });
      
    
      });
      
      
      
    }
   
}
