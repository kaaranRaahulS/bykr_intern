import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Platform } from '@ionic/angular';
import { OtpService } from '../services/otp.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Storage } from '@ionic/storage';

import { SignupserviceService } from '../services/signupservice.service';


import { FormBuilder, FormGroup, Validators, MaxLengthValidator } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { stringify } from '@angular/compiler/src/util';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})

export class HomePage implements OnInit {

  public signUpForm: FormGroup;

  // Variables
  mobile = '';
  password = '';
  checkValue: number;
  SendOtpData: string;
  val = null;

  constructor(private router: Router, private otpservice: OtpService, private http: HttpClient, private formBuilder: FormBuilder, private signupservice: SignupserviceService, private storage: Storage) {

    //Validation for the sign up page
    this.signUpForm = formBuilder.group({
      mobile: ['', Validators.required],
      password: ['', Validators.required]
    });
  }


  // Checking if the user exists already
  ngOnInit() {
    this.storage.get('username').then((val) => {
      if (val != null) {
        this.checkValue = 1;
      }
    });
    if (this.checkValue != 1) {
      this.router.navigate(['slider']);
    } else {
      this.router.navigate(['dashboard']);
    }

  }

  // If a new user signup's 
  Login() {

    // if (this.signUpForm.invalid) {
    //   alert("Enter all the fields!");
    // }
    // else {
    //Concatinating the first and last name and saying it as username 
    // this.checkValue = 1;
    // Storing it in the local storage of the mobile
    // this.storage.set('BykrUser',{mobile:this.mobile}).then(() => 
    // {
    // alert("Saved");
    // });
    // Storing it in the DB , now passing it to the service (SignupserviceService)
    // this.signupservice.NewUserDetails(this.mobile,this.password);
    // Navigating it to the dashboard
    this.router.navigate(['dashboard']);
  }





  //----------------------------------------------------------------------
}





// OTP SERVICE


    // this.otpservice.SendOtp(this.mobile).subscribe((data) => {
    //   this.SendOtpData = String(data['type']);
    //   console.log(this.SendOtpData);
    //   if (this.SendOtpData === "success") {
    //     this.router.navigate(['verification', this.mobile]);
    //   }
    //   else {
    //     alert("Failed to send OTP. Please try again later.")
    //   }
    // });

 //-------------------------------------------------------------
