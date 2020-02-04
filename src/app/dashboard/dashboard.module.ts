import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { DashboardPage } from './dashboard.page';

  const routes: Routes = [
    {
      path: 'dashboard',
      component: DashboardPage,
      children: [
        {
          path: 'rides',
          children: [
            {
              path: '',
              loadChildren: '../rides/rides.module#RidesPageModule'
            }
          ]
        },
        {
          path: 'search',
          children: [
            {
              path: '',
              loadChildren: '../search/search.module#SearchPageModule'
            }
          ]
        },
        {
          path: 'offer',
          children: [
            {
              path: '',
              loadChildren: '../offer/offer.module#OfferPageModule'
            }
          ]
        },
        {
          path: 'inbox',
          children: [
            {
              path: '',
              loadChildren: '../inbox/inbox.module#InboxPageModule'
            }
          ]
        },
        {
          path: 'profile',
          children: [
            {
              path: '',
              loadChildren: '../profile/profile.module#ProfilePageModule'
            }
          ]
        },
        {
          path: '',
          redirectTo: '/dashboard/rides',
          pathMatch: 'full'
        }
      ]
    },
    {
      path: '',
      redirectTo: '/dashboard/rides',
      pathMatch: 'full'
    }
  ];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [DashboardPage]
})
export class DashboardPageModule { }
