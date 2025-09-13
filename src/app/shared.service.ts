import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class SharedService {
 
  private isCollapsedSubject = new BehaviorSubject<boolean>(true); // Initial value
  isCollapsed$ = this.isCollapsedSubject.asObservable();
 
  toggleSidebar() {
    const currentValue = this.isCollapsedSubject.value;
    this.isCollapsedSubject.next(!currentValue); // Toggle the value
  }
   // BehaviorSubject to hold the counts
   private acceptedCountSubject = new BehaviorSubject<number>(0);
   private rejectedCountSubject = new BehaviorSubject<number>(0);
   private pendingCountSubject = new BehaviorSubject<number>(0);
 
   // Expose observables to other components
   acceptedCount$ = this.acceptedCountSubject.asObservable();
   rejectedCount$ = this.rejectedCountSubject.asObservable();
   pendingCount$ = this.pendingCountSubject.asObservable();
 
   // Methods to update counts
   setAcceptedCount(count: number) {
     this.acceptedCountSubject.next(count);
   }
 
   setRejectedCount(count: number) {
     this.rejectedCountSubject.next(count);
   }
 
   setPendingCount(count: number) {
     this.pendingCountSubject.next(count);
   }

    // BehaviorSubject to hold the counts
    private acceptedCountSubject2 = new BehaviorSubject<number>(0);
    private rejectedCountSubject2 = new BehaviorSubject<number>(0);
    private pendingCountSubject2 = new BehaviorSubject<number>(0);
  
    // Expose observables to other components
    acceptedCount2$ = this.acceptedCountSubject2.asObservable();
    rejectedCount2$ = this.rejectedCountSubject2.asObservable();
    pendingCount2$ = this.pendingCountSubject2.asObservable();
  
    // Methods to update counts
    setAcceptedCount2(count: number) {
      this.acceptedCountSubject2.next(count);
    }
  
    setRejectedCount2(count: number) {
      this.rejectedCountSubject2.next(count);
    }
  
    setPendingCount2(count: number) {
      this.pendingCountSubject2.next(count);
    }
}