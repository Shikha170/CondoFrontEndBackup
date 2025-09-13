import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {Router} from '@angular/router';
import { AuthserviceService } from '../Service/authservice.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent 
{
 
  isAdjuster: boolean = false; 
  AdjusterKey: string = '';
 
  constructor(private router: Router,private auth:AuthserviceService) {}
  isSignup = false;
  fullName: string = '';
  email: string = '';
  username: string = '';
  password: string = '';


 
  toggleSignup() {
    this.isSignup = !this.isSignup;
  }
 

  // signup() {
  //   enum Role{
  //     User,
  //     Adjuster
  //   }

  //   const user={
  //     username:this.username,
  //     password:this.password,
  //     email:this.email,
  //     role:Role.User,
  //     key:"Shi",
  //   }

  //   if(this.isAdjuster){
  //     user.role=Role.Adjuster,
  //     user.key=this.AdjusterKey
  //   }
  //   try{
  //     console.log(user)
  //     this.auth.Register(user).subscribe(d=>{
  //       console.log(d);
  //       // Registration successful, switch to login mode
  //       this.isSignup = false;

  //       // Clear input fields for login
  //       this.username = '';
  //       this.password = '';
  //       this.email = '';
  //       this.AdjusterKey = '';
  //       alert("Registration successful! Please log in.");
  //     })
  //   }catch(error){
  //       console.log(error);
  //   }
  //   // this.auth.Register();
  //   // console.log(`Sign Up: ${this.fullName}, ${this.email}, ${this.password}`);
  //   // if (this.isAdjuster) {
   
  //   //   this.router.navigate(['/dashboard']); // Redirect for underwriter
  //   // } else {
     
  //   //   this.router.navigate(['/dashboard']); // Default redirect
  //   // }
  // }
  signup() {
    if (!this.isValidUsername(this.username)) {
      alert('Invalid username. Ensure it does not start with a number, contains no numbers, and is not empty.');
      return;
    }
    if (!this.isValidEmail(this.email)) {
      alert('Invalid email. Please enter a valid email address.');
      return;
    }
    if (!this.isValidPassword(this.password)) {
      alert('Invalid password. Please ensure it is not empty.');
      return;
    }
    enum Role {
      User,
      Adjuster
    }
  
    const user = {
      username: this.username,
      password: this.password,
      email: this.email,
      role: Role.User,
      key: "Shikha",
    };
  
    if (this.isAdjuster) {
      user.role = Role.Adjuster;
      user.key = this.AdjusterKey;
    }
  
    try {
      console.log(user);
      this.auth.Register(user).subscribe(
        (d) => {
          console.log(d);
          // Registration successful, switch to login mode
          this.isSignup = false;
  
          // Clear input fields for login
          this.username = '';
          this.password = '';
          this.email = '';
          this.AdjusterKey = '';
          alert("Registration successful! Please log in.");
        },
        (error) => {
          // Handle error response
          console.log(error);
          let errorMessage = "Registration failed.";
          
          // If the error contains specific information, customize the message
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
  
          // Show the error message
          alert(errorMessage);
        }
      );
    } catch (error) {
      console.log(error);
      alert("An unexpected error occurred. Please try again later.");
    }
  }
  
 
  // login() {
  //   enum Role{
  //     User,
  //     Adjuster
  //   }

  //   const user={
  //     username:this.username,
  //     password:this.password,
  //     email:this.email,
  //     role:Role.User,
  //     key:"fibk",
  //   }

  //   if(this.isAdjuster){
  //     user.role=Role.Adjuster,
  //     user.key=this.AdjusterKey
  //   }
  //   try{
  //     console.log(user)
  //     this.auth.Login(user).subscribe(d=>{
  //       console.log(d);
  //       alert("Login successful.");
  //         this.router.navigate(['/dashboard']);
  //     })
  //   }catch(error){
  //       console.log(error);
  //   }
  // }
  login() {
    if (!this.isValidUsername(this.username)) {
      alert('Invalid username. Ensure it does not start with a number, contains no numbers, and is not empty.');
      return;
    }
    if (!this.isValidPassword(this.password)) {
      alert('Invalid password. Please ensure it is not empty.');
      return;
    }
    enum Role {
      User,
      Adjuster
    }
  
    const user = {
      username: this.username,
      password: this.password,
      email: this.email,
      role: Role.User,
      key: "fibk",
    };
  
    if (this.isAdjuster) {
      user.role = Role.Adjuster;
      user.key = this.AdjusterKey;
    }
  
    try {
      console.log(user);
      this.auth.Login(user).subscribe(
        (d) => {
          console.log(d);
          alert("Login successful.");
            if (this.isAdjuster) {
              this.router.navigate(['/adj-dashboard']); // Redirect to Adjuster Dashboard
            } else {
              this.router.navigate(['/dashboard']); // Redirect to Normal User Dashboard
            }

        },
        (error) => {
          // Handle error response
          console.log(error);
          let errorMessage = "Login failed. Please check your credentials and try again.";
          
          // If the error contains specific information, display a custom message
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
  
          // Show the error message
          alert(errorMessage);
        }
      );
    } catch (error) {
      console.log(error);
      alert("An unexpected error occurred. Please try again later.");
    }
  }
  isValidUsername(username: string): boolean {
    if (!username || username.trim() === '') {
      return false; // Username is empty or whitespace
    }
    if (/^\d/.test(username)) {
      return false; // Username starts with a number
    }
    return true;
  }
  isValidEmail(email: string): boolean {
    if (!email || email.trim() === '') {
      return false; // Email is empty or whitespace
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return false; // Invalid email format
    }
    return true;
  }
  isValidPassword(password: string): boolean {
    if (!password || password.trim() === '') {
      return false; // Password is empty or whitespace
    }
    return true;
  }
    
 
}
