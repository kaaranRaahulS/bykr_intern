import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule , ReactiveFormsModule  } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import {NgxMaterialTimepickerModule} from 'ngx-material-timepicker';


import { IonicModule } from '@ionic/angular';

import { DateandtimePage } from './dateandtime.page';

import { MaterialModule } from '../material.module';
const routes: Routes = [
  {
    path: '',
    component: DateandtimePage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MaterialModule,
    NgxMaterialTimepickerModule,
    ReactiveFormsModule ,
    RouterModule.forChild(routes)
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ],
  declarations: [DateandtimePage]
})
export class DateandtimePageModule {}
