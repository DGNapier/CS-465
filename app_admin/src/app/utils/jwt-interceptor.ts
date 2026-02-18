import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HTTP_INTERCEPTORS } from '@angular/common/http';
import { Injectable, Provider } from '@angular/core';
import { Observable } from 'rxjs';
import { Authentication } from '../services/authentication';

@Injectable()
export class jwtInterceptor implements HttpInterceptor {

  constructor(private authentication: Authentication) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    var isAuthAPI: boolean;

    console.log("Interceptor::URL" + req.url);
    
    if (req.url.includes("/login") || req.url.includes("/register")) {
      isAuthAPI = true;
    } else {
      isAuthAPI = false;
    }

    if (this.authentication.isLoggedIn() && !isAuthAPI) {
      let token = this.authentication.getToken();
      console.log(token);

      const authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      return next.handle(authReq);
    }
    return next.handle(req);
  }
}

export const authInterceptorProvider: Provider = {
  provide: HTTP_INTERCEPTORS,
  useClass: jwtInterceptor, multi: true
};