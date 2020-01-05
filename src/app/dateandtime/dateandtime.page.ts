import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { Moment } from 'moment';
declare var require: any;
var moment = require('moment');

@Component({
  selector: 'app-dateandtime',
  templateUrl: './dateandtime.page.html',
  styleUrls: ['./dateandtime.page.scss'],
})
export class DateandtimePage implements OnInit {

  picklocation: string;
  droplocation: string;
  mobile_number: string;

  today = Date.now();

  selectedDate = '';
  selectedTime = '';

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {

    this.picklocation = this.activatedRoute.snapshot.paramMap.get('picklocation');
    this.droplocation = this.activatedRoute.snapshot.paramMap.get('droplocation');
  }

  ngOnInit() {
    console.log(this.picklocation + "" + this.droplocation);
  }
  PostDetails() {
    alert("No rides !");
    this.router.navigate(['dashboard']);
    //   var check = moment(this.selectedDate).isAfter();
    //   if (check == false && check == null) {
    //     // this.postdet = new PostDet(this.picklocation, this.droplocation, this.selectedTime, this.selectedDate);
    //     alert("Please enter the right date.");
    //     this.router.navigate(['view']);
    //   }
    //    this.offerservice.currentMessage.subscribe(message => this.mobile_number = message);

    //   console.log(this.picklocation + "  " + this.droplocation + " " + this.selectedDate + "  " + this.selectedTime + "  " + this.mobile_number);
    // }

  }
  backtosearch() {
    this.router.navigate(['search']);
  }
}