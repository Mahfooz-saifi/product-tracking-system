import {
  HttpErrorResponse,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';

import { inject } from '@angular/core';

import {
  BehaviorSubject,
  catchError,
  filter,
  finalize,
  switchMap,
  take,
  throwError,
} from 'rxjs';

import { Router } from '@angular/router';

import Swal from 'sweetalert2';

import { TokenService } from '../models/token.service';
import { AuthService } from '../services/auth.service';
import { ErrorhandlerService } from '../services/errorhandler.service';
import { LoaderService } from '../../shared/components/common/loader.service';

// Refresh token request running flag
let isRefreshing = false;

// Queue pending requests while refresh token API is running
const refreshTokenSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn
) => {
  const tokenService = inject(TokenService);
  const authService = inject(AuthService);
  const router = inject(Router);
  const loaderService = inject(LoaderService);
  const errorHandler = inject(ErrorhandlerService);

  const skipLoader =
    req.url.includes('/Auth/login') ||
    req.url.includes('/Auth/refresh-token');

  if (!skipLoader) {
    loaderService.show();
  }

  // Always send cookies/session
  req = req.clone({
    withCredentials: true
  });

  const token = tokenService.getAccessToken();

  // AUTH BYPASS: JWT header band hai, wapas lagane ke liye uncomment karein
//   // Add Authorization header only when token exists
//   if (token) {
//     req = req.clone({
//       setHeaders: {
//         Authorization: `Bearer ${token}`
//       }
//     });
//   }

  // Skip 401 refresh logic for login/refresh APIs
  if (
    req.url.includes('/Auth/login') ||
    req.url.includes('/Auth/refresh-token')
  ) {
    return next(req).pipe(
      finalize(() => {
        if (!skipLoader) {
          loaderService.hide();
        }
      })
    );
  }

  return next(req).pipe(
  catchError((error: HttpErrorResponse) => {

  // AUTH BYPASS: 401 refresh-token / session expired logic band hai
//   if (error.status === 401) {

//     return handle401Error(
//       req,
//       next,
//       tokenService,
//       authService,
//       router
//     );

//   }

  errorHandler.handle(error);

  return throwError(() => error);

}),
    finalize(() => {
      if (!skipLoader) {
        loaderService.hide();
      }
    })
  );
};

function handle401Error(
  request: HttpRequest<any>,
  next: HttpHandlerFn,
  tokenService: TokenService,
  authService: AuthService,
  router: Router
) {
  // If Refresh API Not Running
  if (!isRefreshing) {
    isRefreshing = true;

    refreshTokenSubject.next(null);

    const refreshToken = tokenService.getRefreshToken();

    // No Refresh Token Found
    if (!refreshToken) {
      isRefreshing = false;

      tokenService.clearTokens();

      authService.clearCurrentUser();

      Swal.fire({
        icon: 'warning',
        title: 'Session Expired',
        text: 'Please login again.',
        confirmButtonText: 'OK',
        allowOutsideClick: false,
        heightAuto: false,
      }).then(() => {
        router.navigate(['/signin']);
      });

      return throwError(() => new Error('No Refresh Token'));
    }

    // Call Refresh Token API
    return authService
      .postDataWithoutFileUsingFromBodyData(refreshToken, {
        action: 'refresh-token',
      })
      .pipe(
        switchMap((response: any) => {
          isRefreshing = false;

          const newAccessToken = response?.msg?.token;
          const newRefreshToken = response?.msg?.refreshToken;

          // Save New Tokens
          tokenService.setTokens(
            newAccessToken,
            newRefreshToken
          );

          // Release Pending Requests
          refreshTokenSubject.next(newAccessToken);

          // Retry Original Request
          return next(
            request.clone({
              setHeaders: {
                Authorization: `Bearer ${newAccessToken}`,
              },
            })
          );
        }),

        catchError((error) => {
          isRefreshing = false;

          tokenService.clearTokens();

          authService.clearCurrentUser();

          Swal.fire({
            icon: 'warning',
            title: 'Session Expired',
            text: 'Please login again.',
            confirmButtonText: 'OK',
            allowOutsideClick: false,
            heightAuto: false,
          }).then(() => {
            router.navigate(['/signin']);
          });

          return throwError(() => error);
        })
      );
  }

  // Queue All Requests Until Refresh Completes
  return refreshTokenSubject.pipe(
    filter((token) => token !== null),
    take(1),
    switchMap((token) =>
      next(
        request.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`,
          },
        })
      )
    )
  );
}