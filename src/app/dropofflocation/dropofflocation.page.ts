import { Component, OnInit, NgZone, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { OfferdataService } from '../services/offerdata.service';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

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
  OfferTime = '';
  OfferDate = '';
  markersArray = [];

  picklocation: any;

  offerdroplat: number;
  offerdroplng: number;

  DropOffLocation: string;
  PickLocation: string;

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private geolocation: Geolocation, private zone: NgZone, offerservice: OfferdataService) {

    // RECIEVED DATA FROM THE OFFER PAGE
    console.log(this.activatedRoute);
    var picklocation = this.activatedRoute.snapshot.paramMap.get('pickloc');
    var offerpicklat = this.activatedRoute.snapshot.paramMap.get('offerpicklat');
    var offerpicklng = this.activatedRoute.snapshot.paramMap.get('offerpicklng');

    //Google maps
    this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
    this.autocomplete = { input: '' };
    this.autocompleteItems = [];
    this.geocoder = new google.maps.Geocoder;
    this.markers = [];

  }

  ngOnInit() {
    console.log(this.offerpageDetails);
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
    // console.log(item.description);

    this.geocoder.geocode({ 'placeId': item.place_id }, (results, status) => {
      if (status === 'OK' && results[0]) {
        let position = {
          lat: results[0].geometry.location.lat,
          lng: results[0].geometry.location.lng
        };
        this.offerdroplat = results[0].geometry.location.lat();
        this.offerdroplng = results[0].geometry.location.lng();
        //   let marker = new google.maps.Marker({
        //     position: results[0].geometry.location,
        //     map: this.map,
        //   });
        //   if (marker && marker.setMap) {
        //     marker.setMap(null);
        //   }

        //   this.markers.push(marker);
        //   this.map.setCenter(results[0].geometry.location);
        }
      })

      if (item.description != null) {
        this.DropOffLocation = item.description;
        console.log(this.DropOffLocation);
      }
      else {
        alert('Enter the drop off location');
      }
    }

  PostTheOffer() {
        alert("POSTED SUCCESSFULLY !");
    // this.offerservice.OfferRideDetails()
    this.router.navigate(['dashboard']);
      }
}
