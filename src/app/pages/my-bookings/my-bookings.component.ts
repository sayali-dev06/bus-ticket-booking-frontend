/*import { Component, OnInit } from '@angular/core';
import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-my-bookings',
  standalone:false,
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.css']
})
export class MyBookingsComponent implements OnInit {
  bookings: any[] = [];

  constructor(private busService: BusService) {}

   ngOnInit(): void {
    this.busService.getBookings().subscribe((data: any[]) => {
      this.bookings = data;
    });
  }
}*/

import { Component, OnInit } from '@angular/core';
import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-my-bookings',
  standalone: false,   // जर standalone वापरत नसशील तर false ठेव
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.css']
})
export class MyBookingsComponent implements OnInit {
  bookings: any[] = [];

  constructor(private busService: BusService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  // ✅ bookings load करण्यासाठी function
  loadBookings(): void {
    this.busService.getBookings().subscribe({
      next: (data: any[]) => {
        this.bookings = data;
      },
      error: (err) => {
        console.error('Error loading bookings:', err);
      }
    });
  }
}