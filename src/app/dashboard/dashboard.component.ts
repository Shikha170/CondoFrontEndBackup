import { Component , OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommonComponent } from '../common/common.component';
import { RouterLink } from '@angular/router';
import { SharedService } from '../shared.service';
import { AuthserviceService } from '../Service/authservice.service';


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule,CommonComponent,RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  isCollapsed: boolean = true;
  selectedUser :any = null;
  acceptedCount2: number = 0;
  rejectedCount2: number = 0;
  pendingCount2: number = 0;
  constructor(private sharedService: SharedService , private auth :AuthserviceService) {
    // Subscribe to changes in the isCollapsed property
    this.sharedService.isCollapsed$.subscribe(value => {
      this.isCollapsed = value;
    });
  }
  

  ngOnInit() {
    this.auth.getCurrent().subscribe(d => {
      this.selectedUser = d;
      console.log(d);
      this.sharedService.acceptedCount2$.subscribe((count) => {
        this.acceptedCount2 = count;
      });
  
      this.sharedService.rejectedCount2$.subscribe((count) => {
        this.rejectedCount2 = count;
      });
  
      this.sharedService.pendingCount2$.subscribe((count) => {
        this.pendingCount2 = count;
      });
    });
  }
}
