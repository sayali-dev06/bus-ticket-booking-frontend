/*import { Component } from '@angular/core';

@Component({
  selector: 'app-checkout',
  standalone:false,
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  name: string = '';
  email: string = '';
  phone: string = '';

  constructor() {}

  onSubmit() {
    console.log("Booking Confirmed:");
    console.log("Name:", this.name);
    console.log("Email:", this.email);
    console.log("Phone:", this.phone);
    alert("Booking Confirmed! ✅");
  }
}*/
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-checkout',
  standalone:false,
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  name: string = '';
  email: string = '';
  phone: string = '';

  selectedBus: any;
  selectedSeats: number[] = [];

  constructor(
    private route: ActivatedRoute,
    private busService: BusService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // queryParams madhun bus + seats ghe
    this.route.queryParams.subscribe(params => {
      if (params['bus']) {
        this.selectedBus = JSON.parse(params['bus']);
      }
      if (params['seats']) {
        this.selectedSeats = JSON.parse(params['seats']);
      }
    });
  }

  onSubmit() {
    const bookingData = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      bus: this.selectedBus,
      seats: this.selectedSeats,
      bookingTime: new Date()
    };

    // db.json madhye save karaycha call
    this.busService.confirmBooking(bookingData).subscribe(() => {
      alert("Booking Confirmed! ✅");
      this.router.navigate(['/my-bookings']); // confirm kel ki bookings page la ja
    });
  }
}