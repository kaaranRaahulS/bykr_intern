import { Component } from '@angular/core';
import { Storage } from '@ionic/storage';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage {

  username = '';
  mobile = '';
  userId:string;
  checkValue: any;


  constructor(private storage: Storage, private router: Router) {
  }



  SignUp() {
    if (this.username != null && this.mobile != null) {
      
      this.userId = this.mobile + this.username + Date.now();
      
      this.storage.set('username', this.username);
      this.storage.set('mobile', this.mobile);
      this.storage.set('userId',this.userId);

      this.router.navigate(['dashboard']);
      // this.router.navigate(['verification',this.mobile]);
    }

  }
}
