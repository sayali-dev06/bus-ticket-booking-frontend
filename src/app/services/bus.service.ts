/*import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BusService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getBuses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/buses`);
  }

  getBusById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/buses/${id}`);
  }

  bookTicket(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/bookings`, data);
  }

  getBookings(): Observable<any> {
    return this.http.get(`${this.apiUrl}/bookings`);
  }
}*/

/*import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BusService {

  private apiUrl = 'http://localhost:3000/buses';

  constructor(private http: HttpClient) { }

  getBuses(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getBusById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getCities(): Observable<string[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(buses => {
        const cities = buses.flatMap(bus => [bus.from, bus.to]);
        return Array.from(new Set(cities));
      })
    );
    
  }
  getBookings(): Observable<any[]> {
  return this.http.get<any[]>('http://localhost:3000/bookings'); // db.json madhun
}
  confirmBooking(bookingData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/bookings`, bookingData);
}

}*/
/*import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BusService {

  private apiUrl = 'http://localhost:3000/buses';
  private bookingUrl = 'http://localhost:3000/bookings'; // ✅ वेगळं URL

  constructor(private http: HttpClient) { }

  getBuses(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getBusById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getCities(): Observable<string[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(buses => {
        const cities = buses.flatMap(bus => [bus.from, bus.to]);
        return Array.from(new Set(cities));
      })
    );
  }

  // ✅ सर्व bookings आणायला
  getBookings(): Observable<any[]> {
    return this.http.get<any[]>(this.bookingUrl);
  }

  // ✅ नवीन booking save करायला
  saveBooking(bookingData: any): Observable<any> {
    return this.http.post<any>(this.bookingUrl, bookingData);
  }
    confirmBooking(bookingData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/bookings`, bookingData);
}
}*/

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class BusService {

  private apiUrl = 'http://localhost:3000/buses';
  private bookingUrl = 'http://localhost:3000/bookings'; // bookings साठी

  constructor(private http: HttpClient) { }

  getBuses(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getBusById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  getCities(): Observable<string[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(buses => {
        const cities = buses.flatMap(bus => [bus.sourceCity, bus.destinationCity]);
        return Array.from(new Set(cities));
      })
    );
  }

  // सर्व bookings आणायला
  getBookings(): Observable<any[]> {
    return this.http.get<any[]>(this.bookingUrl);
  }

  // नवीन booking save करायला ✅
  confirmBooking(bookingData: any): Observable<any> {
    return this.http.post<any>(this.bookingUrl, bookingData);
  }
}
