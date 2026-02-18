import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from './trip-data';

@Injectable({
  providedIn: 'root',
})
export class Authentication {
  // Setting up storage and service access
  constructor (
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripData: TripData
  ) {}

  // Var for handling auth responses
  authResp: AuthResponse = new AuthResponse();

  // getting token from storage provider
  // note, the key is "travlr-token"
  public getToken(): string {
    let out: any;
    out = this.storage.getItem("travlr-token");

    // making sure to return a string even if we don't have a token
    if (!out) 
    {
      return "";
    }
    return out;
  }

  // save token to provider, key for our token is "travlr-token"
  public saveToken(token: string): void {
    this.storage.setItem("travlr-token", token);
  }

  // Login method that leverages login method in TripData
  // because method returns an observable, we subscrib to the
  // result and only process when the Observable condition is satisfied
  public login(user: User, passwd: string) : void {
    this.tripData.login(user, passwd)
      .subscribe({
        next: (value: any) => {
          if (value) 
          {
            console.log(value);
            this.authResp = value;
            this.saveToken(this.authResp.token);
          }
        },
        error: (error: any) => {
          console.log("Error " + error);
        }
      })
  }
  
  // register method that leverages register in tripData
  public register(user: User, passwd: string) : void {
    this.tripData.register(user, passwd)
      .subscribe({
        next: (value: any) => {
          if (value) 
          {
            console.log(value);
            this.authResp = value;
            this.saveToken(this.authResp.token);
          }
        },
        error: (error: any) => {
          console.log("Error " + error);
        }
      })
  }

  // log out and remove JWT from storage
  public logout(): void {
    this.storage.removeItem("travlr-token");
  }

  // bool to determine if logged in + token isvalid. even if token reauth if expired
  public isLoggedIn(): boolean {
    const token: string = this.getToken();

    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp > (Date.now() / 1000);
    } else {
      return false;
    }
  }

  // retrieve current user. should only be called AFTER calling method has checked the user
  // isLoggedIn()
  public getCurrentUser(): User {
    const token: string = this.getToken();
    const { email, name } = JSON.parse(atob(token.split(".")[1]));
    return { email, name } as User;
  }
}
