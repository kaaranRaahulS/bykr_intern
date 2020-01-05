import { Component, OnInit, NgZone, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Geolocation } from '@ionic-native/geolocation/ngx';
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

  DropOffLocation: string;
  PickLocation: string;

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private geolocation: Geolocation, private zone: NgZone) {


    this.PickLocation = this.activatedRoute.snapshot.paramMap.get('pickuplocation');

    //Google maps
    this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
    this.autocomplete = { input: '' };
    this.autocompleteItems = [];
    this.geocoder = new google.maps.Geocoder;
    this.markers = [];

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
      this.DropOffLocation = item.description;
      console.log(this.DropOffLocation, this.PickLocation);
      // alert("POSTED SUCCESSFULLY !");
      // this.router.navigate(['dashboard']);
      // this.router.navigate(['dateandtime', this.PickLocation, this.DropOffLocation]);
    }
    else{
      alert('Enter the drop off location');
    }

  //   this.geocoder.geocode({ 'placeId': item.place_id }, (results, status) => {
  //     if (status === 'OK' && results[0]) {
  //       let position = {
  //         lat: results[0].geometry.location.lat,
  //         lng: results[0].geometry.location.lng
  //       };
  //       let marker = new google.maps.Marker({
  //         position: results[0].geometry.location,
  //         map: this.map,
  //       });
  //       if (marker && marker.setMap) {
  //         marker.setMap(null);
  //       }

  //       this.markers.push(marker);
  //       this.map.setCenter(results[0].geometry.location);
  //     }
  //   })
  }
  PostTheOffer()
  {
    alert("POSTED SUCCESSFULLY !");
    this.router.navigate(['dashboard']);
  }
}
