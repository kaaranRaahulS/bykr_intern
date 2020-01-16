import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import {DateandtimePage} from './dateandtime.page';
import {RiderlistComponent} from './riderlist/riderlist.component';
import {PickupDatetimeComponent} from './pickup-datetime/pickup-datetime.component'
const routes: Routes = [
  {
    path: ':picklocation/:droplocation',
    component: PickupDatetimeComponent,
    children:[]
  },
  {
    path: ':picklocation/:droplocation/ridelist',
     component: RiderlistComponent 
}];

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    
  ],
  exports: [RouterModule,]
})
export class dateTimeRoutingModule { }
