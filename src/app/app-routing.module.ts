import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)},
  { path: 'verification/:mobileno', loadChildren: './verification/verification.module#VerificationPageModule' },
  { path: '', loadChildren: './dashboard/dashboard.module#DashboardPageModule' },
  { path: 'rides', loadChildren: './rides/rides.module#RidesPageModule' },
  { path: 'search', loadChildren: './search/search.module#SearchPageModule' },
  { path: 'offer', loadChildren: './offer/offer.module#OfferPageModule' },
  { path: 'inbox', loadChildren: './inbox/inbox.module#InboxPageModule' },
  { path: 'profile', loadChildren: './profile/profile.module#ProfilePageModule' },
  { path: 'dropofflocation/:offerpicklat/:offerpicklng/:pickloc', loadChildren: './dropofflocation/dropofflocation.module#DropofflocationPageModule' },
  { path: 'dateandtime/:picklocation/:droplocation', loadChildren: './dateandtime/dateandtime.module#DateandtimePageModule' },
  { path: 'view/:searchlat/:searchlng', loadChildren: './view/view.module#ViewPageModule' },
  { path: 'slider', loadChildren: './slider/slider.module#SliderPageModule' },
  { path: 'signup', loadChildren: './signup/signup.module#SignupPageModule' }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
