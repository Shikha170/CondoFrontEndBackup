import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Observable,throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { response } from 'express';
@Injectable({
  providedIn: 'root'
})
export class AuthserviceService {

  constructor(private http:HttpClient) { 

  }
  isLogin=false;


  // setLogin(){
  //   this.isLogin=true;
  // }

  Login(data:any) :Observable<any>{
    const url="http://localhost:5158/api/User/login";
    // const user={
    //   username: "user@123",
    //   email: "user@123",
    //   password: "string",
    //   key: "string",
    //   role: "User"
    // }
    console.log(data);
     return this.http.post(url,data,{
      responseType:"text",
      withCredentials:true
    });
  }
  
  Register(data:any){
    const url="http://localhost:5158/api/User/register";
    // const user={
    //   "username": "user@1234",
    //   "email": "user@1234",
    //   "password": "string",
    //   "key": "string",
    //   "role": "User"
    // }
    console.log(data);
    return this.http.post(url,data);
    
  }
  Logout(){
    const url = "http://localhost:5158/api/User/logout"
    return this.http.get(url , {withCredentials:true, responseType: 'text' });
  }

  getCurrent(){
      const url = "http://localhost:5158/api/User/getCurrent";
      return this.http.get(url , {withCredentials:true});
  }



  
}
