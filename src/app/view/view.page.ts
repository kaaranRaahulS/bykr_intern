import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { OfferdataService } from '../services/offerdata.service';
@Component({
  selector: 'app-view',
  templateUrl: './view.page.html',
  styleUrls: ['./view.page.scss'],
})
export class ViewPage implements OnInit {

  searchlat: any;
  searchlng: any;
  returnSearchData: any;

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private offerdataservice: OfferdataService) {
    this.searchlat = this.activatedRoute.snapshot.paramMap.get('searchlat');
    this.searchlng = this.activatedRoute.snapshot.paramMap.get('searchlng');
  }

  ngOnInit() {
    this.returnSearchData = this.offerdataservice.searchRideDetails(this.searchlat, this.searchlng);
    console.log(this.returnSearchData);
  }
}
