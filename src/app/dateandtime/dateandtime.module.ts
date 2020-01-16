import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule , ReactiveFormsModule  } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import {NgxMaterialTimepickerModule} from 'ngx-material-timepicker';


import { IonicModule } from '@ionic/angular';

import { DateandtimePage } from './dateandtime.page';
import {dateTimeRoutingModule} from './dateandtime-router.module'
import {RiderlistComponent} from './riderlist/riderlist.component';
import { MaterialModule } from '../material.module';
import {PickupDatetimeComponent} from './pickup-datetime/pickup-datetime.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MaterialModule,
    NgxMaterialTimepickerModule,
    ReactiveFormsModule ,
    dateTimeRoutingModule
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ],
  declarations: [DateandtimePage,
    RiderlistComponent,
    PickupDatetimeComponent]
})
export class DateandtimePageModule {}
