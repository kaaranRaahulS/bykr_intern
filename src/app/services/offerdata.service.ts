import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OfferdataService {
  vali: any;
  constructor(private http: HttpClient) { }

  OfferRideDetails(userId: string, user_name: string, pickuplocation: string, dropofflocation: string, date: string, time: string, pick_latitude: number, pick_longitude: number, drop_latitude: number, drop_longitude: number) {
    var OfferdataToSend = {
      userId: userId,
      user_name: user_name,
      pickuplocation: pickuplocation,
      dropofflocation: dropofflocation,
      date: date,
      time: time,
      pick_latitude: pick_latitude,
      pick_longitude: pick_longitude,
      drop_latitude: drop_latitude,
      drop_longitude: drop_longitude
    };
    var url = "http://localhost:3300/insertuser/";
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
}
