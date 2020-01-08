import { Component, OnInit, AfterContentInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { OtpService } from '../services/otp.service';

import { ActivatedRoute, Router } from '@angular/router';
import { IfStmt } from '@angular/compiler';

@Component({
  selector: 'app-verification',
  templateUrl: './verification.page.html',
  styleUrls: ['./verification.page.scss'],
})
export class VerificationPage {

  Mobile_No: string;
  otpCode = '';
  VerifyOtpData: string;



  constructor(public activatedRoute: ActivatedRoute, private otpservice: OtpService, private router: Router, private http: HttpClient) {
    this.Mobile_No = this.activatedRoute.snapshot.paramMap.get('mobileno');
  }
  VerifyOTP() {
    
    this.otpservice.VerifyOtp(this.otpCode, this.Mobile_No).subscribe((data) => {
      this.VerifyOtpData = String(data['type']);
      console.log(this.VerifyOtpData);
      if (this.VerifyOtpData === "success") {
        this.router.navigate(['dashboard']);
      }
      else {
        alert("You have entered wrong OTP., Please sign up again.")
        this.router.navigate(['']);
      }
    })

  }


  // if(this.returnValue == "success")  
  // {
  //   this.router.navigate(['/dashboard']);
  // }else
  // {
  //   alert("Enter Valid OTP");
  // }
}



