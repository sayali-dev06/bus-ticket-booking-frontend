import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SearchComponent } from './pages/search/search.component';
import { BusDetailComponent } from './pages/bus-detail/bus-detail.component';
import { SeatSelectionComponent } from './pages/seat-selection/seat-selection.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { MyBookingsComponent } from './pages/my-bookings/my-bookings.component';
import { HomeComponent } from './pages/home/home.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
   
  { path: 'search', component: SearchComponent },
  { path: 'bus/:id', component: BusDetailComponent },
  { path: 'seat-selection/:id', component: SeatSelectionComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'my-bookings', component: MyBookingsComponent }
 
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
