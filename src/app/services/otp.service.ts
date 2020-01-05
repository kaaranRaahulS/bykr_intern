import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OtpService {

  rand = Math.floor(Math.random() * 23) + 1563;
  constructor(private http: HttpClient) { }

  // sending otp along with random number and mobile number 

  SendOtp(mobile: string) {
    return this.http.post("https://control.msg91.com/api/sendotp.php?country=91&otp=" + this.rand + "&message=Your otp is" + this.rand + "&mobile=" + mobile + "&authkey=299484Av6Ba0HV5da8bf2f", "");
  }

  
  // verifying otp by sending the otp code typed out by the user and mobile number 

  VerifyOtp(otpcode : string , mobile: string ) { 
    return this.http.post("https://control.msg91.com/api/verifyRequestOTP.php?country=91&authkey=299484Av6Ba0HV5da8bf2f&mobile=" + mobile + "&otp=" + otpcode , "")
  }

  
  SaveUserData() { }

}