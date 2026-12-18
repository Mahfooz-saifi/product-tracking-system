import { Component, OnInit, inject } from '@angular/core';

import { ActivatedRoute,Router } from '@angular/router';

import { AuthService } from '../../../../core/services/auth.service';
import { TokenService } from '../../../../core/models/token.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-sso-callback',
  standalone: true,
  templateUrl: './sso-callback.component.html',
  styleUrl: './sso-callback.component.css'
})
export class SsoCallbackComponent implements OnInit {

  private readonly route = inject(ActivatedRoute);

  private readonly router = inject(Router);

  private readonly authService = inject(AuthService);

  private readonly tokenService = inject(TokenService);
  private toastr = inject(ToastrService);

  loading = true;

  errorMessage = '';


  // ======================================================
  // INIT
  // ======================================================

  ngOnInit(): void {

    this.handleSsoCallback();

  }


  // ======================================================
  // HANDLE SSO CALLBACK
  // ======================================================

  private handleSsoCallback(): void {

    const code =
      this.route.snapshot.queryParamMap.get('code');

    console.log(
      'SSO Authorization Code:',
      code
    );


    if (!code) {

      this.loading = false;

      this.errorMessage =
        'SSO authorization code not found.';

      return;

    }


    this.exchangeCode(code);

  }


  // ======================================================
  // EXCHANGE AUTHORIZATION CODE
  // ======================================================

private exchangeCode(code: string): void {

  // ===== START LOADER =====

  this.loading = true;

  this.errorMessage = '';

  // ===== EXCHANGE SSO CODE =====

  this.authService
    .exchangeSsoCode(code)
    .subscribe({

      // ===== SUCCESS =====

      next: (response: any) => {

        console.log(
          'FULL SSO LOGIN RESPONSE:',
          response
        );

        // ===== LOGIN FAILED =====

        if (
          response?.success === false ||
          !response?.msg?.token
        ) {

          this.errorMessage =

            response?.errors?.[0] ||

            response?.message ||

            response?.msg ||

            'SSO Login Failed';

          this.toastr.error(

            this.errorMessage,

            'Login Failed',

            {
              timeOut: 3000,
              closeButton: true,
              progressBar: true,
            }

          );

          this.loading = false;

          return;
        }

        // ===== TOKENS =====

        const accessToken =
          response?.msg?.token;

        const refreshToken =
          response?.msg?.refreshToken;

        // ===== SAVE TOKENS =====

        this.tokenService.setTokens(

          accessToken,

          refreshToken

        );

        console.log(
          'SSO Tokens Saved Successfully'
        );


                        // ======================================================
// SAVE LOGIN TYPE
// USER LOGGED IN THROUGH SSO
// ======================================================

sessionStorage.setItem(
  'loginType',
  'SSO'
);
        // ===== DECODE JWT =====

        let jwtClaims: any = {};

        try {

          jwtClaims = JSON.parse(

            atob(
              accessToken.split('.')[1]
            )

          );

          console.log(
            'JWT Claims:',
            jwtClaims
          );

        }
        catch (e) {

          console.error(
            'Unable To Decode JWT',
            e
          );

        }

        // ===== ROLE =====

        const role =
          response?.msg?.roleId;

        console.log(
          'USER ROLE:',
          role
        );

        // ===== SAVE USER =====

        this.authService.setCurrentUser({

          id:
            response?.msg?.userID,

          userName:
            response?.msg?.userName,

          role:
            role,

          ...jwtClaims

        });

        // ===== SUCCESS TOAST =====

        this.toastr.success(

          'Login Successful',

          'Welcome',

          {
            timeOut: 3000,
            closeButton: true,
            progressBar: true,
          }

        );

        // ===== STOP LOADER =====

        this.loading = false;

        // ===== ROLE BASED ROUTING =====

        if (

          role == '1'

        ) {

          console.log(
            'Redirecting To Admin Dashboard'
          );

          this.router.navigate([
            '/admin'
          ]);

        }

        else if (

          role == '2'

        ) {

          console.log(
            'Redirecting To Patal Officer Dashboard'
          );

          this.router.navigate([
            '/patalOfficer'
          ]);

        }

        else if (

          role == '3'

        ) {

          console.log(
            'Redirecting To DM Operator Dashboard'
          );

          this.router.navigate([
            '/dmOperator/patalReport'
          ]);

        }

        else {

          console.log(
            'Unknown Role'
          );

          this.toastr.error(

            'Role Not Authorized',

            'Access Denied'

          );

          this.tokenService.clearTokens?.();

          this.router.navigate([
            '/signin'
          ]);

        }

      },

      // ===== HTTP ERROR =====

      error: (error) => {

        console.log(
          'SSO LOGIN ERROR:',
          error
        );

        this.loading = false;

        this.errorMessage =

          error?.error?.errors?.[0] ||

          error?.error?.message ||

          error?.error?.msg ||

          'SSO Login Failed';

        // ===== ERROR TOAST =====

        this.toastr.error(

          this.errorMessage,

          'Login Failed',

          {

            timeOut: 3000,
            closeButton: true,
            progressBar: true,

          }

        );

      }

    });

}



  // ======================================================
  // JWT DECODER
  // ======================================================

  // private decodeJwt(token: string): any | null {

  //   try {

  //     const parts =
  //       token.split('.');


  //     if (parts.length !== 3) {

  //       return null;

  //     }


  //     const payload =
  //       parts[1];


  //     const base64 =
  //       payload
  //         .replace(/-/g, '+')
  //         .replace(/_/g, '/');


  //     const paddedBase64 =
  //       base64.padEnd(
  //         base64.length +
  //         (4 - base64.length % 4) % 4,
  //         '='
  //       );


  //     const jsonPayload =
  //       decodeURIComponent(
  //         atob(paddedBase64)
  //           .split('')
  //           .map(
  //             char =>
  //               '%' +
  //               (
  //                 '00' +
  //                 char
  //                   .charCodeAt(0)
  //                   .toString(16)
  //               ).slice(-2)
  //           )
  //           .join('')
  //       );


  //     return JSON.parse(jsonPayload);

  //   }
  //   catch (error) {

  //     console.error(
  //       'JWT Decode Failed:',
  //       error
  //     );

  //     return null;

  //   }

  // }


  // // ======================================================
  // // SUCCESS TOAST
  // // ======================================================

  // private toastrSuccess(): void {

  //   console.log(
  //     'SSO Login Successful'
  //   );

  // }

}