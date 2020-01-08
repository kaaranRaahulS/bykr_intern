import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage implements OnInit {

  username = '';
  mobile = '';
  checkValue: any;


  constructor(private storage: Storage, private router: Router) {
  }

  ngOnInit() {

  }

  SignUp() {
    if (this.username != null && this.mobile != null) {
      this.storage.set('username', this.username);
      this.storage.set('mobile', this.mobile);
      this.router.navigate(['verification',this.mobile]);
    }

  }
}
