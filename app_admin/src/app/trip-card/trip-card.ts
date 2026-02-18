import { Component, OnInit, Input, Output, EventEmitter, output } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css',
})

export class TripCard implements OnInit {
  @Input("trip") trip: any;
  @Output() deleteTripEvent = new EventEmitter<Trip>();

  constructor(private router: Router, private authentication: Authentication) {}

  ngOnInit(): void {
    
  }

  public editTrip(trip: Trip) {
    localStorage.removeItem("tripCode");
    localStorage.setItem("tripCode", trip.code);
    this.router.navigate(["edit-trip"]);
  }

  public deleteTrip(trip: Trip): void {
    this.deleteTripEvent.emit(trip);
  }

  public isLoggedIn() {
    return this.authentication.isLoggedIn();
  }
}
