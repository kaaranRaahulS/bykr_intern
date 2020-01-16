import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-riderlist',
  templateUrl: './riderlist.component.html',
  styleUrls: ['./riderlist.component.scss'],
})
export class RiderlistComponent implements OnInit {
  public ridersList: any = [];
  constructor() { }

  ngOnInit() {
    this.ridersList = [
      {
        time: {
          from: '12-jan-2019 14:00',
          to: '13-jan-2019  12:00'
        },
        place: {
          from: 'hyderabad',
          to: 'banglore',
          extra_distance: '',
          less_distance: ''
        },
        riderDetail: {
          name: 'sakthi Swarop',
          ratings: 5,
          ride_img: '../'
        },
        rideAmount: 12000,
        no_of_seats: 5

      },
      {
        time: {
          from: '12-jan-2019 12:00',
          to: '13-jan-2019  12:00'
        },
        place: {
          from: 'hyderabad',
          to: 'banglore',
          extra_distance: '',
          less_distance: ''
        },
        riderDetail: {
          name: 'Chaitnya',
          ratings: 3,
          ride_img: '../'
        },
        rideAmount: 1500,
        no_of_seats: 4

      },
      {
        time: {
          from: '12-jan-2019 80:00',
          to: '13-jan-2019  12:00'
        },
        place: {
          from: 'hyderabad',
          to: 'banglore',
          extra_distance: '',
          less_distance: ''
        },
        riderDetail: {
          name: 'Ram Singh',
          ratings: 5,
          ride_img: '../'
        },
        rideAmount: 12000,
        no_of_seats: 5

      }
    ];
  }

}
