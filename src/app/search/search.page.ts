import { Component, OnInit, ViewChild, NgZone } from '@angular/core';
import { Moment } from 'moment';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { Router } from '@angular/router';

declare var google;
declare var require: any;
var moment = require('moment');

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit {

  [x: string]: any;
  markersArray = [];

  PickUpLocation: string;
  DropOffLocation: string;


  today = Date.now();
  selectedDate = '';
  selectedTime = '';

  constructor(private geolocation: Geolocation, private zone: NgZone, private router: Router) {
    this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
    this.autocomplete = { input: '' };
    this.autocompletedrop = { input: '' };

    this.autocompleteItems = [];
    this.autocompleteItemsDrop = [];

  }

  ngOnInit() {

  }
  updateSearchResults() {
    if (this.autocomplete.input == '') {
      this.autocompleteItems = [];
      return;
    }
    this.GoogleAutocomplete.getPlacePredictions({ input: this.autocomplete.input },
      (predictions, status) => {
        this.autocompleteItems = [];
        this.zone.run(() => {
          predictions.forEach((prediction) => {
            this.autocompleteItems.push(prediction);
          });
        });
      });
  }

  selectSearchResult(item) {
    // this.clearMarkers();
    this.autocompleteItems = [];
    console.log(item.description);

    if (item.description != null) {
      this.PickUpLocation = item.description;

    } else {
      alert('Enter the pick up location');
    }
  }



  updateSearchResultsDrop() {
    if (this.autocompletedrop.input == '') {
      this.autocompleteItemsDrop = [];
      return;
    }
    this.GoogleAutocomplete.getPlacePredictions({ input: this.autocompletedrop.input },
      (predictions, status) => {
        this.autocompleteItemsDrop = [];
        this.zone.run(() => {
          predictions.forEach((prediction) => {
            this.autocompleteItemsDrop.push(prediction);
          });
        });
      });
  }

  selectSearchResultDrop(item) {
    // this.clearMarkers();
    this.autocompleteItemsDrop = [];
    console.log(item.description);

    if (item.description != null) {
      this.DropOffLocation = item.description;
      this.router.navigate(['dateandtime',this.PickUpLocation,this.DropOffLocation]);
    } else {
      alert('Enter the pick up location');
    }
  }

  search() {
    // var check = moment(this.selectedDate).isAfter();

    // if (check == false && check == null) {
    //   alert("Please enter the right date.");
    // }
    alert("There is no ride available!")
    this.router.navigate(['dashboard']);
  }


}
