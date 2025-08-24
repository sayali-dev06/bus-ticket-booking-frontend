/*import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-bus-detail',
   standalone: false,
  templateUrl: './bus-detail.component.html',
  styleUrls: ['./bus-detail.component.css']
})
export class BusDetailComponent implements OnInit {
  bus: any;

  constructor(private route: ActivatedRoute, private busService: BusService, private router: Router) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.busService.getBusById(id).subscribe(data => {
      this.bus = data;
    });
  }

  proceedToSeats() {
    this.router.navigate(['/seat-selection', this.bus.id]);
  }
}*/

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-bus-detail',
  standalone:false,
  templateUrl: './bus-detail.component.html',
  styleUrls: ['./bus-detail.component.css']
})
export class BusDetailComponent implements OnInit {
  bus: any;

  constructor(private route: ActivatedRoute, private busService: BusService, private router: Router) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.busService.getBusById(id).subscribe(data => {
      this.bus = data;
    });
  }

  proceedToSeats() {
    this.router.navigate(['/seat-selection', this.bus.id]);
  }
}
