import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from './spinner.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

 constructor(
    private spinner : SpinnerService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    this.spinner.setSpinner(true)

    const mReq = request.clone({
      setHeaders : {
        Auth : 'Token From LS'
      }
    })

    return next.handle(mReq).pipe(
      finalize(() => {
        this.spinner.setSpinner(false)
      })
    )
  }
}
