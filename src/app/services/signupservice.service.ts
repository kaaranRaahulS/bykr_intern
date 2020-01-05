import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SignupserviceService {

  constructor(private http: HttpClient) { }
  vali : any;

  NewUserDetails( mobile : string , password : string)
  {
    var dataToSend = {
          mobile:mobile,
          password:password
        };
        var url = "http://localhost:3300/insertuser/";
        this.http.post(url, { data: JSON.stringify(dataToSend) },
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
