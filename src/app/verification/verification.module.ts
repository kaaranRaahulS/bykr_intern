import { NgModule , CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { NgOtpInputModule } from  'ng-otp-input';

import { IonicModule } from '@ionic/angular';

import { VerificationPage } from './verification.page';

const routes: Routes = [
  {
    path: '',
    component: VerificationPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NgOtpInputModule,
    RouterModule.forChild(routes)
  ],schemas: [ CUSTOM_ELEMENTS_SCHEMA ],
  declarations: [VerificationPage]
})
export class VerificationPageModule {}
