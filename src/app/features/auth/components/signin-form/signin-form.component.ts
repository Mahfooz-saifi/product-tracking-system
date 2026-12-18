import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  Router,
  RouterLink,
  RouterModule
} from '@angular/router';

import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';
import {
  AuthService
} from '../../../../core/services/auth.service';

import {
  TokenService
} from '../../../../core/models/token.service';

import {
  ToastrService
} from 'ngx-toastr';

@Component({
  selector: 'app-signin-form',

  standalone: true,

  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './signin-form.component.html',

  styleUrls: ['./signin-form.component.css'],
})

export class SigninFormComponent implements OnInit {

  // = UI VARIABLES =

  showPassword = false;

  showLoginCard = false;

  isLoading = false;

  isChecked = false;

  errorMessage = '';
  // for captcha use
  captchaImage = '';



  captchaId = '';

  // = FORM =

  loginForm!: FormGroup;

  // = SERVICES =

  private authService = inject(AuthService);

  private router = inject(Router);

  private fb = inject(FormBuilder);

  private tokenService = inject(TokenService);

  private toastr = inject(ToastrService);

  // = INIT =

  ngOnInit(): void {

    this.initializeForm();
    this.loadCaptcha();
  }

  // = FORM INIT =

  initializeForm(): void {

    this.loginForm = this.fb.group({

      // userName: [ '',Validators.required],
     userName: ['Admin', Validators.required],
      // password: [ '',Validators.required],

     password: ['Admin@12345', Validators.required],
        captcha: [ '',Validators.required]

      // captchaCode: ['ABCD'],

      // sessionCaptcha: ['ABCD'],

      //captcha: ['', Validators.required]

    });
  }

  // = LOGIN =

  // = LOGIN =

  // login(): void {

  //   // ===== FORM VALIDATION =====

  //   if (this.loginForm.invalid) {

  //     this.loginForm.markAllAsTouched();

  //     this.toastr.warning(
  //       'Please fill all required fields',
  //       'Validation'
  //     );

  //     return;
  //   }

  //   // ===== START LOADER =====

  //   this.isLoading = true;

  //   this.errorMessage = '';

  //   console.log(
  //     'Login Payload:',
  //     this.loginForm.value
  //   );

  //   // ===== LOGIN API =====

  //   this.authService
  //     //.login(this.loginForm.value)

  //     .postDataWithoutFileUsingFromBodyData(this.loginForm.value, {
  //       action: "login",
  //     })

  //     .subscribe({

  //       // ===== SUCCESS =====

  //       next: (response: any) => {

  //         console.log(
  //           'FULL LOGIN RESPONSE:',
  //           response
  //         );

  //         // ===== LOGIN FAILED =====

  //         if (
  //           response?.success === false ||
  //           !response?.msg?.token
  //         ) {

  //           this.errorMessage =

  //             response?.errors?.[0] ||

  //             response?.msg ||

  //             'Invalid Username Or Password';

  //           // ===== ERROR TOAST =====

  //           this.toastr.error(
  //             this.errorMessage,
  //             'Login Failed',
  //             {
  //               timeOut: 3000,
  //               closeButton: true,
  //               progressBar: true,
  //             }
  //           );

  //           this.isLoading = false;

  //           return;
  //         }

  //         // ===== TOKENS =====

  //         const accessToken =
  //           response?.msg?.token;

  //         const refreshToken =
  //           response?.msg?.refreshToken;

  //         // ===== SAVE TOKENS =====

  //         this.tokenService.setTokens(
  //           accessToken,
  //           refreshToken
  //         );




  //         console.log(
  //           'Tokens Saved Successfully'
  //         );


  //         //decode jwt
  //         let jwtClaims: any = {};

  //         try {

  //           jwtClaims = JSON.parse(
  //             atob(
  //               accessToken.split('.')[1]
  //             )
  //           );

  //           console.log(
  //             'JWT Claims:',
  //             jwtClaims
  //           );

  //         }
  //         catch (e) {

  //           console.error(
  //             'Unable To Decode JWT',
  //             e
  //           );

  //         }

  //         // ===== ROLE =====

  //         const role =
  //           response?.msg?.roleName
  //             ?.toLowerCase();

  //         console.log(
  //           'USER ROLE:',
  //           role
  //         );

  //         // ===== SAVE USER =====

  //         this.authService.setCurrentUser({

  //           // Existing Properties

  //           id:
  //             response?.msg?.userID,

  //           userName:
  //             response?.msg?.userName,

  //           role:
  //             role,

  //           // Entire JWT Payload

  //           ...jwtClaims

  //         });

  //         // ===== SUCCESS TOAST =====

  //         this.toastr.success(
  //           'Login Successful',
  //           'Welcome',
  //           {
  //             timeOut: 3000,
  //             closeButton: true,
  //             progressBar: true,
  //           }
  //         );

  //         // ===== STOP LOADER =====

  //         this.isLoading = false;

  //         // ===== ROLE BASED ROUTING =====

  //         if (
  //           role === 'admin'
  //         ) {

  //           console.log(
  //             'Redirecting To Admin Dashboard'
  //           );

  //           this.router.navigate([
  //             '/admin'
  //           ]);
  //         }

  //         else if (

  //           role === 'sub admin' || role === 'subadmin' || role === 'sub-admin') {

  //           console.log(
  //             'Redirecting To Sub Admin Dashboard'
  //           );

  //           this.router.navigate([
  //             '/sub-admin/forwordToDM'
  //           ]);
  //         }

  //         else {

  //           console.log(
  //             'Unknown Role'
  //           );

  //           this.toastr.error(
  //             'Role Not Authorized',
  //             'Access Denied'
  //           );

  //           this.router.navigate([
  //             '/signin'
  //           ]);
  //         }
  //       },

  //       // ===== HTTP ERROR =====

  //       error: (error) => {

  //         console.log(
  //           'LOGIN ERROR:',
  //           error
  //         );

  //         this.isLoading = false;

  //         this.errorMessage =

  //           error?.error?.errors?.[0] ||

  //           error?.error?.msg ||

  //           error?.error?.message ||

  //           'Login Failed';

  //         // ===== ERROR TOAST =====

  //         this.toastr.error(
  //           this.errorMessage,
  //           'Login Failed',
  //           {
  //             timeOut: 3000,
  //             closeButton: true,
  //             progressBar: true,
  //           }
  //         );
  //       }
  //     });
  // }


  login(): void {

  // ===== FORM VALIDATION =====

  if (this.loginForm.invalid) {

    this.loginForm.markAllAsTouched();

    this.toastr.warning(
      'Please fill all required fields',
      'Validation'
    );

    return;
  }

  // ===== START LOADER =====

  this.isLoading = true;

  this.errorMessage = '';

  // ===== LOGIN PAYLOAD =====

  const payload = {

    userName: this.loginForm.value.userName,

    password: this.loginForm.value.password,
    captcha: this.loginForm.value.captcha

    // captcha: this.loginForm.value.captcha,

    // captchaId: this.captchaId

  };

  console.log('Login Payload==========:',payload);

  // ===== LOGIN API =====

  this.authService

    .postDataWithoutFileUsingFromBodyData(payload, {

      action: 'login'

    })

    .subscribe({

      // ===== SUCCESS =====

      next: (response: any) => {

        console.log(
          'FULL LOGIN RESPONSE:',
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

            'Invalid Username, Password or Captcha';

          this.toastr.error(

            this.errorMessage,

            'Login Failed',

            {
              timeOut: 3000,
              closeButton: true,
              progressBar: true,
            }

          );

          // Reload Captcha

          this.loadCaptcha();

          // Clear Captcha Field

          this.loginForm.patchValue({

            captcha: ''

          });

          this.isLoading = false;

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
          'Tokens Saved Successfully'
        );


                        // ==================================================
// SAVE LOGIN TYPE
// NORMAL LOGIN
// ==================================================

sessionStorage.setItem(
  'loginType',
  'NORMAL'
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

          response?.msg?.roleId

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

        // ===== CLEAR CAPTCHA =====

        this.loginForm.patchValue({

          captcha: ''

        });

        // ===== STOP LOADER =====

        this.isLoading = false;

        // ===== ROLE BASED ROUTING =====

        if (

          role == '1'

        ) {

         console.log('Redirecting To Admin Dashboard?????????');

  this.router.navigate(['/admin']);


        }

        else if (

          role == '2'

        ) {

          console.log(

            'Redirecting To Sub Admin Dashboard'

          );

          this.router.navigate([

            '/patalOfficer'

          ]);

        }


           else if (

          role == '3'

        ) {

          console.log(

            'Redirecting To Sub Admin Dashboard'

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

          this.router.navigate([

            '/signin'

          ]);

        }

      },

      // ===== HTTP ERROR =====

      error: (error) => {

        console.log(

          'LOGIN ERROR:',

          error

        );

        this.isLoading = false;

        this.errorMessage =

          error?.error?.errors?.[0] ||

          error?.error?.message ||

          error?.error?.msg ||

          'Login Failed';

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

        // ===== RELOAD CAPTCHA =====

        this.loadCaptcha();

        // ===== CLEAR CAPTCHA =====

        this.loginForm.patchValue({

          captcha: ''

        });

      }

    });

}
  // = SHOW / HIDE PASSWORD =

  togglePasswordVisibility(): void {

    this.showPassword =
      !this.showPassword;
  }

  // for captcha 

// loadCaptcha(): void {

//   // Clear previous captcha
//   this.captchaImage = '';
//   this.captchaId = '';

//   this.authService
//     .getWithGet({}, { action: 'get-captcha' })
//     .subscribe({

//       next: (res: any) => {

//         if (res?.success && res?.msg) {

//           this.captchaImage = res.msg.captchaImage;
//           this.captchaId = res.msg.captchaId;

//         } else {

//           this.toastr.error(
//             res?.message || 'Unable to load captcha.'
//           );

//         }

//       },

//       error: (error) => {

//         console.error('Captcha Error:', error);

//         this.toastr.error(
//           error?.error?.message || 'Unable to load captcha.'
//         );

//       }

//     });

// }




//captcha imaage 

loadCaptcha(): void {

  this.captchaImage = '';

  this.authService
    .getWithGet({}, { action: 'get-captcha' })
    .subscribe({

    next: (res: any) => {
  console.log('captchaImage????',res);
  console.log(res.captchaImg);

  this.captchaImage = res.captchaImg;
},

      error: (err) => {

        console.error(err);
        this.toastr.error('Unable to load captcha.');

      }

    });
}


refreshCaptcha(): void {
  this.loadCaptcha();
}
}