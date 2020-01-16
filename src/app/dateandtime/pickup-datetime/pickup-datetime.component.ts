import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

declare var require: any;
var moment = require('moment');

@Component({
  selector: 'app-pickup-datetime',
  templateUrl: './pickup-datetime.component.html',
  styleUrls: ['./pickup-datetime.component.scss'],
})
export class PickupDatetimeComponent implements OnInit {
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

  ngOnInit() {}
  PostDetails() {
    this.router.navigateByUrl(this.router.url+'/ridelist');
  }
  backtosearch() {
    this.router.navigate(['search']);
  }
}
