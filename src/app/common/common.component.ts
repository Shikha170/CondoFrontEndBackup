import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SharedService } from '../shared.service';
import { ButtonModule } from 'primeng/button';
import {Router} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { AuthserviceService } from '../Service/authservice.service';
import { ClaimserviceService } from '../Service/claimservice.service';

@Component({
  selector: 'app-common',
  imports: [CommonModule,FormsModule,RouterLink,ButtonModule,AvatarModule],
  templateUrl: './common.component.html',
  styleUrl: './common.component.css'
})
export class CommonComponent {
  selectedUser :any = null;
  userType: string = ''; // Track whether it's a "User" or "Adjuster"
  notifications: any = null;
  
  showNotifications: boolean = false; // Default is hidden
  notificationCount: number = 3; // Example count
  
  // Dynamic notifications array
  expandedIndex: number | null = null; // Tracks which notification is expanded
  isCollapsed: boolean = true;

  constructor(private sharedService: SharedService,private router:Router,private auth:AuthserviceService , private notifi :ClaimserviceService) {
    this.sharedService.isCollapsed$.subscribe(value => {
      this.isCollapsed = value;
    });
  }
  toggleSidebar() {
    this.sharedService.toggleSidebar();
  }


  
  logout() {
    this.auth.Logout().subscribe(d=>{
      console.log(d);
    })
    console.log('Log in again');
    this.router.navigate(['/']);
  }
  ngAfterViewInit(): void {
    // debugger
    const notificationIcon = document.getElementById('notificationIcon');
    const notificationPopup = document.getElementById('notificationPopup');
    if (notificationIcon && notificationPopup) {
      console.log("inside if")
      // Toggle notification popup visibility
      notificationIcon.addEventListener('click', (event) => {
        console.log("inside add eventlistner");
        console.log("inside nitificaiton popou style 1" , notificationPopup.style.display);
        notificationPopup.style.display =
          notificationPopup.style.display === 'none' ? 'block' : 'none';
        console.log("inside nitificaiton popou style 2" , notificationPopup.style.display);
        event.stopPropagation(); // Prevent immediate closing
      });
 
      // Hide popup when clicking outside
      document.addEventListener('click', (event) => {
        if (
          !notificationPopup.contains(event.target as Node) &&
          event.target !== notificationIcon
        ) {
          notificationPopup.style.display = 'none';
        }
      });
    }
 
    this.fetchNotifications(); // Load notifications dynamically
  }
 
  fetchNotifications(): void {
    // this.notifications = [
    //   'Your quote has been approved!',
    //   'Premium payment due tomorrow.',
    //   'Travel insurance policy updated.',
    //   'Claim #12345 has been processed.',
    //   'New message from support.',
    //   'Reminder: Update your travel details.',
    // ];
    this.notifi.GetYourNotification().subscribe(d=>{
      this.notifications=d;
      console.log("we are here",d);
      // location.reload();
    })
    
  }
 
 
  toggleNotification(index: number, event: Event): void {
    event.stopPropagation(); // Prevent parent click handlers from being triggered
    this.expandedIndex = (this.expandedIndex === index) ? null : index;
    this.notifications[index].timestamp = new Date();  
  }
  
 
  markAsRead(index: number, event: Event): void {
    event.stopPropagation(); // Prevent collapsing the notification
    console.log(`Notification at index ${index} marked as read.`);
    // Add logic to handle marking the notification as read
  }
 
  goToClaim(index: number, event: Event): void {
    event.stopPropagation(); // Prevent collapsing the notification
    console.log(`Navigating to claim for notification at index ${index}`);
    // Add logic to navigate to claim-related functionality
  }

  getNoti(){
    this.notifi.GetYourNotification().subscribe(d=>{
      this.notifications = d;
      this.showNotifications = !this.showNotifications;
    })
    
  }


  ngOnInit() {
    this.auth.getCurrent().subscribe(d => {
      this.selectedUser = d;
      console.log(d);
    });
  }
}

