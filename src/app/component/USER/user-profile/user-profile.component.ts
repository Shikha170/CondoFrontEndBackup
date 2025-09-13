import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ActivatedRoute, Router, NavigationEnd,RouterOutlet, RouterLink } from '@angular/router';
import { ChartModule } from 'primeng/chart';
import Chart from 'chart.js/auto';
import { filter } from 'rxjs/operators';
import { AuthserviceService } from '../../../Service/authservice.service';


@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    RouterOutlet,
    RouterLink,
    ChartModule
  ],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements AfterViewInit, OnInit {
  selectedUser:any=null;
  public currentUrl: string = ''; // 👈 Make it public
  constructor(private router: Router,private auth:AuthserviceService) { 
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentUrl = event.urlAfterRedirects;
      });
  }
 
  // isContentVisible: boolean = true; // This will control the visibility of the content in <main>

  //   hideContent() {
  //       this.isContentVisible = false; // Hide the content when a link is clicked
  //       this.router.navigate(['/user-profile/help-support']);
  //   }
  //   showContent() {
  //     this.isContentVisible = true; // Show content again when navigating back
  // }
  

  
  ngOnInit() {
    this.auth.getCurrent().subscribe(d => {
      this.selectedUser = d;
      console.log(d);
    });
  }

 

  ngAfterViewInit(): void {
    const ctx = document.getElementById('dummyDonutChart') as HTMLCanvasElement;
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Accepted', 'Others'],
        datasets: [{
          data: [65, 35],
          backgroundColor: ['#4caf50', '#e0e0e0'],
          hoverBackgroundColor: ['#388e3c', '#bdbdbd'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '70%',
        plugins: {
          legend: { display: false }
        }
      }
    });

    // Bar chart
    const barCtx = document.getElementById('claimsBarChart') as HTMLCanvasElement;
    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: ['Accepted', 'Rejected', 'Pending'],
        datasets: [{
          data: [130, 40, 25],
          backgroundColor: ['#4caf50', '#f44336', '#ffc107'],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            display: false,
            grid: { display: false }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    });
  }

  isOpen: boolean = true;
  toggle() {
    this.isOpen = !this.isOpen;
  }
}




  // Flag to manage the visibility of the overview component
  // showOverview = true;

  // Initialize routerSub as null or undefined to satisfy TypeScript
  // private routerSub: Subscription | null = null;

 // ngOnInit() {
  //   // Subscribe to route changes to track the active route
  //   this.routerSub = this.router.events.subscribe(() => {
  //     this.checkRoute();
  //   });

  //   // Initial check to handle default state
  //   this.checkRoute();
  // }

  // ngOnDestroy() {
  //   // Clean up the subscription when the component is destroyed
  //   if (this.routerSub) {
  //     this.routerSub.unsubscribe();
  //   }
  // }

  // Check if the current route is a child route (e.g., help-support)
  // private checkRoute(): void {
  //   const currentUrl = this.router.url;
  //   // Hide overview if a child route is active
  //   this.showOverview = !currentUrl.includes('/user-profile/');
  // }

  // Toggle sidebar state (optional)
