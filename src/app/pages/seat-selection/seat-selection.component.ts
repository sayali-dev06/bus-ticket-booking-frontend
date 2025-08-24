

/*import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BusService } from '../../services/bus.service';

@Component({
  selector: 'app-seat-selection',
  standalone:false,
  templateUrl: './seat-selection.component.html',
  styleUrls: ['./seat-selection.component.css']
})
export class SeatSelectionComponent implements OnInit {
  busId: number | null = null;
  bus: any;

  constructor(private route: ActivatedRoute, private busService: BusService) {}

  ngOnInit(): void {
    this.busId = Number(this.route.snapshot.paramMap.get('id'));
    this.busService.getBuses().subscribe((data: any[]) => {
      this.bus = data.find(b => b.id === this.busId);
    });
  }
}*/

/*import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-seat-selection',
  standalone:false,
  templateUrl: './seat-selection.component.html',
  styleUrls: ['./seat-selection.component.css']
})
export class SeatSelectionComponent implements OnInit {
  seatRows: any[] = [];

  ngOnInit(): void {
    // Example: 5 rows with 2 seats left + 2 seats right
    let seatNumber = 1;
    for (let i = 0; i < 5; i++) {
      this.seatRows.push({
        left: [
          { label: 'L' + seatNumber++, booked: false, selected: false },
          { label: 'L' + seatNumber++, booked: false, selected: false }
        ],
        right: [
          { label: 'R' + seatNumber++, booked: false, selected: false },
          { label: 'R' + seatNumber++, booked: false, selected: false }
        ]
      });
    }

    // Example: few booked seats
    this.seatRows[0].left[0].booked = true;
    this.seatRows[2].right[1].booked = true;
  }

  toggleSeat(seat: any): void {
    if (seat.booked) return; // booked seat click hot nahi
    seat.selected = !seat.selected;
  }

  confirmBooking(): void {
    const selectedSeats = this.seatRows
      .flatMap(r => [...r.left, ...r.right])
      .filter(s => s.selected)
      .map(s => s.label);

    alert("You booked: " + selectedSeats.join(", "));
  }
}*/
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-seat-selection',
  standalone:false,
  templateUrl: './seat-selection.component.html',
  styleUrls: ['./seat-selection.component.css']
})
export class SeatSelectionComponent implements OnInit {
  busId!: number;
  seatRows: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.busId = +this.route.snapshot.paramMap.get('id')!;
    this.generateSeats();
  }

  generateSeats(): void {
    this.seatRows = Array.from({ length: 5 }, (_, rowIndex) => ({
      row: rowIndex + 1,
      left: [
        { label: `L${rowIndex * 2 + 1}`, booked: false, selected: false },
        { label: `L${rowIndex * 2 + 2}`, booked: false, selected: false }
      ],
      right: [
        { label: `R${rowIndex * 2 + 1}`, booked: false, selected: false },
        { label: `R${rowIndex * 2 + 2}`, booked: false, selected: false }
      ]
    }));
  }

  toggleSeat(seat: any): void {
    if (!seat.booked) seat.selected = !seat.selected;
  }

  confirmBooking(): void {
    const selectedSeats = this.seatRows
      .flatMap(r => [...r.left, ...r.right])
      .filter(s => s.selected);

    if (selectedSeats.length === 0) {
      alert("Please select at least one seat!");
      return;
    }

    const booking = {
      busId: this.busId,
      name: "Test User",
      email: "test@test.com",
      seats: selectedSeats.map(s => s.label),
      date: new Date()
    };

    this.http.post("http://localhost:3000/bookings", booking)
      .subscribe(() => {
        alert("Booking confirmed!");
        this.router.navigate(['/checkout']);
      });
  }
}
