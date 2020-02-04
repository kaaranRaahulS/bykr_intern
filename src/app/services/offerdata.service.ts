import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConstantPool } from '@angular/compiler';

@Injectable({
  providedIn: 'root'
})
export class OfferdataService {
  searchData: any;
  vali: any;
  constructor(private http: HttpClient) { }

  OfferRideDetails(userId: string, username: string, pickuplocation: string, dropofflocation: string, date: string, time: string, pick_latitude: string, pick_longitude: string, drop_latitude: number, drop_longitude: number) {
    var OfferdataToSend = {
      userId: userId,
      user_name: username,
      picklocation: pickuplocation,
      droplocation: dropofflocation,
      date: date,
      time: time,
      pick_latitude: pick_latitude,
      pick_longitude: pick_longitude,
      drop_latitude: drop_latitude,
      drop_longitude: drop_longitude
    };
    var url = "http://localhost:3300/insertoffer_ride/";
    this.http.post(url, { data: JSON.stringify(OfferdataToSend) },
      {
        headers: new HttpHeaders({ "content-Type": "application/json" })
      }).subscribe((data) => {
        alert(JSON.stringify(data));
        console.log(JSON.stringify(data));
        this.vali = data['headers'].ok;
        console.log(this.vali);
      });

  }


  searchRideDetails(searchlat: any, searchlng: any) {
    var OfferdataToSearch =
    {
      searchlat: searchlat,
      searchlng: searchlng
    }

    var url = "http://localhost:3300/search_ride/";
    this.http.post(url, { data: JSON.stringify(OfferdataToSearch) },
      {
        headers: new HttpHeaders({ "content-Type": "application/json" })
      }).subscribe((data) => {
        this.searchData = data;
      });
    return this.searchData;
  }
}
