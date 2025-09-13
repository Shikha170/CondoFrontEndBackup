import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
 
@Component({
  selector: 'app-plan',
  imports:[CommonModule, FormsModule],
  templateUrl: './plan.component.html',
  styleUrls: ['./plan.component.css']
})
export class PlanComponent {
  plans = [
    {
      type: 'Free',
      price: 0,
      features: ['Up to 100 emails per day', 'Unlimited contacts']
    },
    {
      type: 'Standard',
      price: 99,
      features: ['Up to 100,000 emails per day', 'No daily limits', 'Email support']
    },
    {
      type: 'Enterprise',
      price: 399,
      features: ['Up to 1,000,000 emails per day', 'Marketing automation', 'Landing pages', 'Telephone support']
    }
  ];
 
  showPopup = false;
  selectedPlan: any = null;
 
  openPopup(plan: any) {
    this.selectedPlan = plan;
    this.showPopup = true;
  }
 
  closePopup() {
    this.showPopup = false;
  }
 
  dragging = false;
offsetX = 0;
offsetY = 0;
 
startDrag(event: MouseEvent) {
  this.dragging = true;
  this.offsetX = event.clientX - (event.target as HTMLElement).getBoundingClientRect().left;
  this.offsetY = event.clientY - (event.target as HTMLElement).getBoundingClientRect().top;
 
  document.addEventListener('mousemove', this.drag);
  document.addEventListener('mouseup', this.stopDrag);
}
 
drag = (event: MouseEvent) => {
  if (this.dragging) {
    const cart = document.getElementById('draggable-cart')!;
    cart.style.left = `${event.clientX - this.offsetX}px`;
    cart.style.top = `${event.clientY - this.offsetY}px`;
    cart.style.right = 'auto'; // override fixed right
  }
};
 
stopDrag = () => {
  this.dragging = false;
  document.removeEventListener('mousemove', this.drag);
  document.removeEventListener('mouseup', this.stopDrag);
};
 
showQuotePopup = false;
 
openQuotePopup(plan: any) {
  this.selectedPlan = plan;
  this.showQuotePopup = true;
}
 
closeQuotePopup() {
  this.showQuotePopup = false;
}
 
 
  agreedToTerms = false;
  showTermsPopup = false;
 
openTermsPopup() {
  this.showTermsPopup = true;
}
 
  downloadQuote() {
    // Logic to download the quote
    alert("Quote downloading...");
  }
 
  confirmDecline() {
    const confirmResult = confirm("Are you sure you want to decline?");
    if (confirmResult) {
      this.showPopup = false;
      setTimeout(() => alert("Your quote has been declined."), 300);
    }
  }
 
  acceptTerms() {
    if (this.agreedToTerms) {
      this.showPopup = false;
      alert("You have accepted the terms.");
    }
  }
 
}
 
 