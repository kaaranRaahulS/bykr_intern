import { Component, OnInit, AfterContentInit, ViewChild, NgZone } from '@angular/core';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { Router } from '@angular/router';

declare var google;
@Component({
  selector: 'app-offer',
  templateUrl: './offer.page.html',
  styleUrls: ['./offer.page.scss'],
})
//AfterContentInit
export class OfferPage implements OnInit {

  [x: string]: any;

  map;
  @ViewChild('mapElement', { static: true }) mapElement;
  lat: number;
  lng: number;
  markersArray = [];

  offerpicklat: number;
  offerpicklng: number;

  PickUpLocation: string;


  constructor(private geolocation: Geolocation, private zone: NgZone, private router: Router) {
    this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
    this.autocomplete = { input: '' };
    this.autocompleteItems = [];
    this.geocoder = new google.maps.Geocoder;
    this.markers = [];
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
    //this.clearMarkers();
    this.autocompleteItems = [];
    console.log(item.description);

    this.geocoder.geocode({ 'placeId': item.place_id }, (results, status) => {
      if (status === 'OK' && results[0]) {
        var position = {
          lat: results[0].geometry.location.lat,
          lng: results[0].geometry.location.lng,
        };
        // Searched location coordinates
        this.offerpicklat = results[0].geometry.location.lat();
        this.offerpicklng = results[0].geometry.location.lng();

        // alert(this.offerpicklng + " lol " + this.offerpicklng);
        if (item.description) {
        
          this.router.navigate(['dropofflocation', this.offerpicklat, this.offerpicklng, item.description]);
        }
        var marker = new google.maps.Marker({
          position: results[0].geometry.location,
          map: this.map,
        });
        if (marker && marker.setMap) {
          marker.setMap(null);
        }
        this.markers.push(marker);
        this.map.setCenter(results[0].geometry.location);
      }
    })

    // if (item.description != null) {
    // this.PickUpLocation = item.description;
    // var droppage =
    // {
    //   offerpicklat: this.offerpicklat,
    //   offerpicklng: this.offerpicklng,
    //   PickUpLocation: this.PickUpLocation
    // }
    // var dropPageDetails = JSON.stringify(droppage);
    // this.router.navigate(['dropofflocation',this.offerpicklat,this.offerpicklng,this.PickUpLocation]);
    // } else {
    // alert('Enter the pick up location');
    // }
  }


  ngOnInit() {
    //this.clearMarkers();
    this.geolocation.getCurrentPosition().then((resp) => {
      var pos = {
        lat: resp.coords.latitude,
        lng: resp.coords.longitude
      };
      var marker = new google.maps.Marker({
        position: pos,
        map: this.map,
        title: 'I am here!'
      });
      this.markers.push(marker);
      this.map.setCenter(pos);
    }).catch((error) => {
      console.log('Error getting location', error);
    });
  }


  ngAfterContentInit(): void {
    this.map = new google.maps.Map(
      this.mapElement.nativeElement,
      {
        //center: { lat: 20.5937 , lng: 78.9629 },
        zoom: 10,
        mapTypeControl: false,
        zoomControl: false,
        scaleControl: false,
        streetViewControl: false,
      }
    );

  }

}
