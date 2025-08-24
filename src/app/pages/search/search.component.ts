

/*import { Component, OnInit } from '@angular/core';
import { BusService } from '../../services/bus.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone:false,
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  fromCity: string = '';
  toCity: string = '';
  buses: any[] = [];
  allBuses: any[] = [];
  sourceCities: string[] = [];
  destinationCities: string[] = [];
  searchClicked: boolean = false; // track karaycha

  constructor(private busService: BusService, private router: Router) {}

  ngOnInit(): void {
    this.busService.getBuses().subscribe((data: any[]) => {
      this.allBuses = data;

      // unique cities gheun dropdown bharaycha
      this.sourceCities = [...new Set(data.map(bus => bus.sourceCity))];
      this.destinationCities = [...new Set(data.map(bus => bus.destinationCity))];
    });
  }

  searchBuses(): void {
    this.searchClicked = true;
    this.buses = this.allBuses.filter(bus =>
      bus.sourceCity === this.fromCity && bus.destinationCity === this.toCity
    );
  }

  bookNow(busId: number): void {
    this.router.navigate(['/seat-selection', busId]);
  }
}
*/

/*import { Component, OnInit } from '@angular/core';
import { BusService } from '../../services/bus.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone:false,
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  fromCity: string = '';
  toCity: string = '';
  buses: any[] = [];
  allBuses: any[] = [];

  constructor(private busService: BusService, private router: Router) {}

  ngOnInit(): void {
    this.busService.getBuses().subscribe((data: any[]) => {
      this.allBuses = data;
    });
  }

  searchBuses(): void {
    this.buses = this.allBuses.filter(bus =>
      bus.sourceCity === this.fromCity && bus.destinationCity === this.toCity
    );
  }

  bookNow(busId: number): void {
    this.router.navigate(['/seat-selection', busId]);
  }
}*/
import { Component, OnInit } from '@angular/core';
import { BusService } from '../../services/bus.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  fromCity: string = '';
  toCity: string = '';
  buses: any[] = [];
  allBuses: any[] = [];
  searchClicked: boolean = false;  

  sourceCities: string[] = [];
  destinationCities: string[] = [];

  constructor(private busService: BusService, private router: Router) {}

  ngOnInit(): void {
    this.busService.getBuses().subscribe((data: any[]) => {
      this.allBuses = data;

      
      this.sourceCities = [...new Set(data.map(bus => bus.sourceCity))];
      this.destinationCities = [...new Set(data.map(bus => bus.destinationCity))];
    });
  }

  searchBuses(): void {
    this.searchClicked = true; 
    this.buses = this.allBuses.filter(bus =>
      bus.sourceCity === this.fromCity && bus.destinationCity === this.toCity
    );
  }

  bookNow(busId: number): void {
    this.router.navigate(['/seat-selection', busId]);
  }
}



