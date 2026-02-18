import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-delete-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './delete-trip.html',
  styleUrl: './delete-trip.css',
})
export class DeleteTrip implements OnInit {

  public deleteForm!: FormGroup;
  trip!: Trip;
  submitted = false;
  message: string = "";

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {

    // retrieving the tripCode
    let tripCode = localStorage.getItem("tripCode");
    if (!tripCode) {
      alert("Something's wrong, can't find the tripCode!");
      this.router.navigate([""]);
      return;
    }

    console.log("DeleteTripComponent::ngOnInit");
    console.log("tripcode: " + tripCode);

    this.deleteForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ["", Validators.required],
      length: ["", Validators.required],
      start: ["", Validators.required],
      resort: ["", Validators.required],
      perPerson: ["", Validators.required],
      image: ["", Validators.required],
      description: ["", Validators.required]
    });

    this.tripData.getTrip(tripCode)
      .subscribe({
        next: (value: any) => {
          this.trip = value;

          if (value && value.length > 0) {
            this.deleteForm.patchValue(value[0]);
            this.message = "Trip: " + tripCode + " retrieved";
          } else {
            this.message = "No Trip Retrieved!";
          }

          console.log(this.message);
        },
        error: (error: any) => {
          console.log("Error:", error);
        }
      });
  }

  public onSubmit(): void {
    this.submitted = true;

    const tripCode = this.deleteForm.value.code;

    this.tripData.deleteTrip(tripCode).subscribe({
      next: () => {
        console.log("Trip deleted:", tripCode);
        localStorage.removeItem("tripCode");
        this.router.navigate([""]);
      },
      error: (error: any) => {
        console.log("Error deleting trip:", error);
      }
    });
  }

  get f() { 
    return this.deleteForm.controls; 
  }
}
