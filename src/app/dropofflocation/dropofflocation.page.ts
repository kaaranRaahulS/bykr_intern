import { Component, OnInit, NgZone, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { OfferdataService } from '../services/offerdata.service';
import { Storage } from '@ionic/storage';

declare var google;

@Component({
  selector: 'app-dropofflocation',
  templateUrl: './dropofflocation.page.html',
  styleUrls: ['./dropofflocation.page.scss'],
})
export class DropofflocationPage implements OnInit {
  [x: string]: any;

  map;
  @ViewChild('mapElement', { static: true }) mapElement;
  lat: number;
  lng: number;
  markersArray = [];

  userId: string;
  username: string;
  pickuplocation: any;
  droplocation: string;
  OfferDate = '';
  OfferTime = '';
  offerpicklat: string;
  offerpicklng: string;
  offerdroplat: number;
  offerdroplng: number;



  constructor(private storage: Storage, private router: Router, private activatedRoute: ActivatedRoute, private geolocation: Geolocation, private zone: NgZone, private offerservice: OfferdataService) {

    // RECIEVED DATA FROM THE OFFER PAGE
    // console.log(this.activatedRoute);
    this.picklocation = this.activatedRoute.snapshot.paramMap.get('pickloc');
    this.offerpicklat = this.activatedRoute.snapshot.paramMap.get('offerpicklat');
    this.offerpicklng = this.activatedRoute.snapshot.paramMap.get('offerpicklng');

    //Google maps
    this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
    this.autocomplete = { input: '' };
    this.autocompleteItems = [];
    this.geocoder = new google.maps.Geocoder;
    this.markers = [];

  }

  ngOnInit() {
    this.storage.get('username').then((val) => {
      this.username = val;
    })
    this.storage.get('userId').then((val) => {
      this.userId = val;
    })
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
    this.droplocation = item.description;
    this.autocompleteItems = [];

    this.geocoder.geocode({ 'placeId': item.place_id }, (results, status) => {
      if (status === 'OK' && results[0]) {
        let position = {
          lat: results[0].geometry.location.lat,
          lng: results[0].geometry.location.lng
        };
        this.offerdroplat = results[0].geometry.location.lat();
        this.offerdroplng = results[0].geometry.location.lng();

      }
    })
  }

  PostTheOffer() {
    this.offerservice.OfferRideDetails(this.userId, this.username, this.picklocation, this.droplocation, this.OfferDate, this.OfferTime, this.offerpicklat, this.offerpicklng, this.offerdroplat, this.offerdroplng);
    alert("POSTED SUCCESSFULLY !");
    this.router.navigate(['dashboard']);
  }
}
