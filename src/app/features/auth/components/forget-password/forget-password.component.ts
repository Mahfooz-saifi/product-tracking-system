// import {
//   Component,
//   inject,
//   OnInit
// } from '@angular/core';

// import {
//   CommonModule
// } from '@angular/common';

// import {
//   ReactiveFormsModule,
//   FormGroup,
//   Validators
// } from '@angular/forms';

// import {
//   Router,
//   RouterLink
// } from '@angular/router';

// import {
//   AuthService
// } from '../../../../core/services/auth.service';

// import {
//   ApiCommonService
// } from '../../../../core/services/api-common.service';

// @Component({
//   selector: 'app-forget-password',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     RouterLink
//   ],
//   templateUrl: './forget-password.component.html',
//   styleUrls: ['./forget-password.component.css']
// })
// export class ForgetPasswordComponent
//   extends ApiCommonService
//   implements OnInit {

//   private authService = inject(AuthService);

//   isLoading = false;
//   // for captcha use
//   captchaImage = '';
//   captchaId = '';

//   forgotPasswordForm!: FormGroup;

//   ngOnInit(): void {

//     this.initializeForm();
//     this.loadCaptcha()
//   }

//   private initializeForm(): void {

//     this.forgotPasswordForm = this.fb.group({

//       //email: ['', [Validators.required, Validators.email]],
//       mobileNo: ['', [Validators.required]],
//       captcha: ['', Validators.required]


//     });

//   }

//   get f() {

//     return this.forgotPasswordForm.controls;

//   }

//   sendOtp(): void {

//     // ===== FORM VALIDATION =====

//     if (this.forgotPasswordForm.invalid) {

//       this.forgotPasswordForm.markAllAsTouched();

//       return;

//     }

//     this.isLoading = true;

//     // ===== PAYLOAD =====

//     const payload = {

//       //email: this.forgotPasswordForm.value.email.trim(),
//       mobileNo: this.forgotPasswordForm.value.mobileNo.trim(),

//       captcha: this.forgotPasswordForm.value.captcha,

//      // captchaId: this.captchaId

//     };

//     console.log('Forgot Password Payload:', payload);

//     // ===== API =====

//     this.authService

//       .postDataWithoutFileUsingFromBodyData(

//         payload,

//         {

//           action: 'forgot-password'

//         }

//       )

//       .subscribe({

//         // ===== SUCCESS =====

//         next: (response: any) => {

//           this.isLoading = false;

//           if (!response?.success) {

//             this.toastr.error(

//               response?.message ||

//               'Unable to send OTP.'

//             );

//             // Reload Captcha

//             this.loadCaptcha();

//             // Clear Captcha Input

//             this.forgotPasswordForm.patchValue({

//               captcha: ''

//             });

//             return;

//           }

//           // Save Email

//          // sessionStorage.setItem('resetEmail',payload.email);

//          sessionStorage.setItem('resetMobile', payload.mobileNo);

//           this.toastr.success(response?.message || 'OTP sent successfully.');

//           // Navigate

//           this.router.navigate([ '/verify-otp' ]);

//         },

//         // ===== ERROR =====

//         error: (error) => {

//           this.isLoading = false;

//           this.toastr.error(

//             error?.error?.message ||

//             'Something went wrong.'

//           );

//           // Reload Captcha

//           this.loadCaptcha();

//           // Clear Captcha

//           this.forgotPasswordForm.patchValue({

//             captcha: ''

//           });

//         }

//       });

//   }


//   // for captcha use
//   loadCaptcha(): void {

//     this.captchaImage = '';
//   //  this.captchaId = '';

//     this.authService
//       .getWithGet({}, { action: 'get-captcha' })
//       .subscribe({

//         next: (res: any) => {

//           if (res?.success) {

//             this.captchaImage = res.msg.captchaImage;
//            // this.captchaId = res.msg.captchaId;

//           }

//         },

//         error: () => {

//           this.toastr.error(
//             'Unable to load captcha.'
//           );

//         }

//       });

//   }

// }




import { Component, ElementRef, OnInit, QueryList, ViewChildren, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray, AbstractControl, ValidationErrors } from '@angular/forms';
import { ApiCommonService } from '../../../../core/services/api-common.service';
import { AuthService } from '../../../../core/services/auth.service';
import { RouterLink } from '@angular/router';
import { ForgotPasswordRequest, ForgotPasswordResponse, ResetPasswordRequest, ResetPasswordResponse, VerifyOtpRequest, VerifyOtpResponse } from './forgetModal';

@Component({

  selector: 'app-forget-password',

  standalone: true,

  imports: [CommonModule, ReactiveFormsModule, RouterLink, ReactiveFormsModule],

  templateUrl: './forget-password.component.html',

  styleUrls: ['./forget-password.component.css']

})

export class ForgetPasswordComponent extends ApiCommonService implements OnInit {

  public authService = inject(AuthService)
  //=========================================================
  // OTP Input References
  //=========================================================

  @ViewChildren('otpInput')

  otpInputs!: QueryList<ElementRef<HTMLInputElement>>;
  //=========================================================
  // Dependency Injection
  //=========================================================



  //=========================================================
  // Main Form
  //=========================================================

  forgotPasswordForm!: FormGroup;

  //=========================================================
  // Stepper
  // 1 = Mobile
  // 2 = OTP
  // 3 = Reset Password
  //=========================================================

  currentStep = 1;

  //=========================================================
  // Loader
  //=========================================================

  isLoading = false;

  //=========================================================
  // Captcha
  //=========================================================

  captchaImage = '';


  captchaId = '';

  //=========================================================
  // User Details
  //=========================================================

  mobileNo = '';

  //email = '';
  //userNameOrEmail = ''; 

  token = '';

  //=========================================================
  // OTP
  //=========================================================

  countdown = 30;

  canResend = false;

  timer: any;

  //=========================================================
  // Password
  //=========================================================

  showPassword = false;

  showConfirmPassword = false;

  passwordStrength = 0;

  passwordStrengthText = '';

  //=========================================================
  // Init
  //=========================================================

  ngOnInit(): void {

    this.initializeForm();

    // this.loadCaptcha();
    this.f['newPassword'].valueChanges.subscribe(() => {

      this.calculatePasswordStrength();

    });
    this.loadCaptcha()
  }

  //=========================================================
  // Build Form
  //=========================================================

  private initializeForm(): void {

    this.forgotPasswordForm = this.fb.group({

      userNameOrEmail: ['Admin', Validators.required],

      mobileNo: ['9876543210', [
        Validators.required,
        Validators.pattern(/^[6-9]\d{9}$/)
      ]],

      captcha: ['', Validators.required],

      otp: this.fb.array(
        Array.from({ length: 5 }, () => this.fb.control(''))
      ),

      newPassword: ['', Validators.required],

      confirmPassword: ['', Validators.required]

    });

  }


  //=========================================================
  // Password Match
  //=========================================================

  passwordMatchValidator = (control: AbstractControl): ValidationErrors | null => {

    const password =

      control.get('newPassword')?.value;

    const confirm =

      control.get('confirmPassword')?.value;

    return password === confirm

      ? null

      : {

        passwordMismatch: true

      };

  };



  //=========================================================
  // Password Strength
  //=========================================================

  calculatePasswordStrength(): void {

    const password =

      this.f['newPassword'].value || '';

    let score = 0;

    if (password.length >= 8) score += 20;

    if (/[A-Z]/.test(password)) score += 20;

    if (/[a-z]/.test(password)) score += 20;

    if (/\d/.test(password)) score += 20;

    if (/[@$!%*?&]/.test(password)) score += 20;

    this.passwordStrength = score;

    if (score <= 20) {

      this.passwordStrengthText = 'Weak';

    }

    else if (score <= 40) {

      this.passwordStrengthText = 'Fair';

    }

    else if (score <= 60) {

      this.passwordStrengthText = 'Good';

    }

    else if (score <= 80) {

      this.passwordStrengthText = 'Strong';

    }

    else {

      this.passwordStrengthText = 'Very Strong';

    }

  }


  //=========================================================
  // Toggle Password
  //=========================================================

  togglePassword(): void {

    this.showPassword =

      !this.showPassword;

  }

  //=========================================================
  // Toggle Confirm Password
  //=========================================================

  toggleConfirmPassword(): void {

    this.showConfirmPassword =

      !this.showConfirmPassword;

  }


  //=========================================================
  // Reset Password
  //=========================================================

  resetPassword(): void {

    if (

      this.f['newPassword'].invalid ||

      this.f['confirmPassword'].invalid ||

      this.forgotPasswordForm.errors

    ) {

      this.forgotPasswordForm.markAllAsTouched();

      return;

    }

    this.isLoading = true;

    const payload: ResetPasswordRequest = {


      mobileNo: this.f['mobileNo'].value.trim(),


      userNameOrEmail: this.f['userNameOrEmail'].value,


      token: this.token,

      newPassword: this.f['newPassword'].value,

      confirmPassword: this.f['confirmPassword'].value

    };

    this.authService
      .resetPassword(payload)
      .subscribe({

        next: (response: ResetPasswordResponse) => {

          this.isLoading = false;

          if (!response.success) {

            this.toastr.error(
              response.message ||
              'Unable To Reset Password'
            );

            return;

          }

          sessionStorage.removeItem(
            'resetMobile'
          );

          sessionStorage.removeItem(
            'resetToken'
          );

          this.toastr.success(
            response.message ||
            'Password Changed Successfully'
          );

          this.router.navigate([
            '/signin'
          ]);

        },

        error: (error: any) => {

          this.isLoading = false;

          this.toastr.error(
            error?.error?.message ??
            'Something went wrong.'
          );

        }

      });

  }
  //=========================================================
  // Shortcut
  //=========================================================

  get f() {

    return this.forgotPasswordForm.controls;

  }

  //=========================================================
  // OTP FormArray
  //=========================================================

  get otpControls(): FormArray {

    return this.forgotPasswordForm.get('otp') as FormArray;

  }





  //=========================================================
  // Step Methods
  //=========================================================

  goToStep(step: number): void {

    this.currentStep = step;

  }

  nextStep(): void {

    if (this.currentStep < 3) {

      this.currentStep++;

    }

  }

  previousStep(): void {

    if (this.currentStep > 1) {

      this.currentStep--;

    }

  }


  //=========================================================
  // Send OTP
  //=========================================================

  sendOtp(): void {
    console.log('??????????????????', this.forgotPasswordForm.value);
    console.log('!!!!!!!!!!!!!!!!!!', this.f['userNameOrEmail'].value);
    if (this.f['userNameOrEmail'].invalid || this.f['mobileNo'].invalid || this.f['captcha'].invalid) {
      this.forgotPasswordForm.markAllAsTouched();
      // return;
    }

    this.isLoading = true;

    this.mobileNo = this.f['mobileNo'].value.trim();

    const payload: ForgotPasswordRequest = {
      mobileNo: this.f['mobileNo'].value,
      userNameOrEmail: this.f['userNameOrEmail'].value,
      captcha: this.f['captcha'].value,
      captchaId: ''
    };
    console.log('payload=============', payload);
    this.authService
      .forgotPassword(payload)
      .subscribe({

        next: (response: ForgotPasswordResponse) => {

          this.isLoading = false;

          if (!response.success) {

            this.toastr.error(
              response.message || 'Unable to send OTP.'
            );

            this.loadCaptcha();

            this.forgotPasswordForm.patchValue({
              captcha: ''
            });

            return;

          }

          sessionStorage.setItem('forgotData', JSON.stringify({

            mobileNo: this.f['mobileNo'].value.trim(),
            userNameOrEmail: this.f['userNameOrEmail'].value

          })
          );

          this.toastr.success(
            response.message || 'OTP Sent Successfully.'
          );

          this.currentStep = 2;

          this.startTimer();

          this.clearOTP();

          this.focusFirstOTP();

          this.loadCaptcha();

          this.forgotPasswordForm.patchValue({
            captcha: ''
          });

        },

        error: (error: any) => {

          this.isLoading = false;

          this.toastr.error(
            error?.error?.message ??
            'Something went wrong.'
          );

          this.loadCaptcha();

        }

      });

  }

  //=========================================================
  // Verify OTP
  //=========================================================

  verifyOtp(): void {

    const otp = this.otpControls.value.join('');

    if (otp.length !== 5) {
      this.toastr.error('Please enter valid OTP.');
      return;
    }

    if (
      this.f['userNameOrEmail'].invalid ||
      this.f['mobileNo'].invalid
    ) {
      this.forgotPasswordForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const payload: VerifyOtpRequest = {
      mobileNo: this.f['mobileNo'].value.trim(),
      userNameOrEmail: this.f['userNameOrEmail'].value,
      otp: otp
    };

    this.authService.verifyOtp(payload).subscribe({

      next: (response: VerifyOtpResponse) => {

        this.isLoading = false;

        if (!response.success) {
          this.toastr.error(response.message || 'Invalid OTP.');
          return;
        }

        this.token = response?.msg?.token ?? '';

        sessionStorage.setItem('resetToken', this.token);

        this.toastr.success(
          response.message || 'OTP Verified Successfully.'
        );

        this.currentStep = 3;

        this.clearOTP();
      },

      error: (error: any) => {

        this.isLoading = false;

        this.toastr.error(
          error?.error?.message ?? 'OTP Verification Failed.'
        );

      }

    });

  }


  //=========================================================
  // Resend OTP
  //=========================================================

  resendOtp(): void {

    this.canResend = false;

    this.countdown = 30;
    const payload = {
      mobileNo: this.f['mobileNo'].value.trim(),
      userNameOrEmail: this.f['userNameOrEmail'].value
    };

    this.authService

      .postDataWithoutFileUsingFromBodyData(

        payload,

        {

          action: 'forgot-password'

        }

      )

      .subscribe({

        next: (response: any) => {

          if (!response?.success) {

            this.canResend = true;

            this.toastr.error(

              response?.message ||

              'Unable To Send OTP.'

            );

            return;

          }

          this.toastr.success(

            response?.message ||

            'OTP Sent Successfully.'

          );

          // Restart Timer

          this.startTimer();

          // Clear Previous OTP

          this.clearOTP();

          // Focus First Box

          this.focusFirstOTP();

        },

        error: (error: any) => {

          this.canResend = true;

          this.toastr.error(

            error?.error?.message ||

            'Unable To Send OTP.'

          );

        }

      });

  }


  //=========================================================
  // Start OTP Timer
  //=========================================================

  startTimer(): void {

    if (this.timer) {

      clearInterval(

        this.timer

      );

    }

    this.canResend = false;

    this.countdown = 30;

    this.timer =

      setInterval(() => {

        if (this.countdown > 0) {

          this.countdown--;

        }

        if (this.countdown === 0) {

          clearInterval(

            this.timer

          );

          this.canResend = true;

        }

      }, 1000);

  }


  //=========================================================
  // Load Captcha
  //=========================================================

  loadCaptcha(): void {

    this.captchaImage = '';

    this.authService
      .getWithGet({}, { action: 'get-captcha' })
      .subscribe({

        next: (res: any) => {

          console.log('Captcha Response:', res);

          this.captchaImage = res.captchaImg;

          // Future
          // this.captchaId = res.captchaId;

        },

        error: (err) => {

          console.error(err);

          this.toastr.error(
            'Unable to load captcha.'
          );

        }

      });

  }



  //=========================================================
  // Move To Next OTP Box
  //=========================================================

  moveNext(

    event: Event,

    index: number

  ): void {

    const input =

      event.target as HTMLInputElement;

    let value = input.value;

    // Only Number

    value = value.replace(/[^0-9]/g, '');

    input.value = value;

    this.otpControls.at(index).setValue(value);

    if (

      value.length === 1 &&

      index < this.otpInputs.length - 1

    ) {

      this.otpInputs

        .toArray()[index + 1]

        .nativeElement

        .focus();

    }

  }


  //=========================================================
  // Keyboard Navigation
  //=========================================================

  keyDown(

    event: KeyboardEvent,

    index: number

  ): void {

    const key = event.key;

    // Backspace

    if (

      key === 'Backspace'

    ) {

      const current =

        this.otpControls.at(index).value;

      if (

        !current &&

        index > 0

      ) {

        this.otpInputs

          .toArray()[index - 1]

          .nativeElement

          .focus();

      }

      return;

    }

    // Left Arrow

    if (

      key === 'ArrowLeft' &&

      index > 0

    ) {

      event.preventDefault();

      this.otpInputs

        .toArray()[index - 1]

        .nativeElement

        .focus();

    }

    // Right Arrow

    if (

      key === 'ArrowRight' &&

      index < this.otpInputs.length - 1

    ) {

      event.preventDefault();

      this.otpInputs

        .toArray()[index + 1]

        .nativeElement

        .focus();

    }

  }


  //=========================================================
  // Paste Complete OTP
  //=========================================================

  pasteOTP(

    event: ClipboardEvent

  ): void {

    event.preventDefault();

    const pasted =

      event.clipboardData

        ?.getData('text')

        .replace(/\D/g, '')

        .substring(0, 6) || '';

    if (!pasted) {

      return;

    }

    pasted

      .split('')

      .forEach((digit, index) => {

        if (

          index <

          this.otpControls.length

        ) {

          this.otpControls

            .at(index)

            .setValue(digit);

        }

      });

    const lastIndex =

      Math.min(

        pasted.length,

        this.otpInputs.length

      ) - 1;

    if (lastIndex >= 0) {

      this.otpInputs

        .toArray()[lastIndex]

        .nativeElement

        .focus();

    }

  }


  //=========================================================
  // Clear OTP
  //=========================================================

  clearOTP(): void {

    this.otpControls.controls

      .forEach(control =>

        control.setValue('')

      );

    setTimeout(() => {

      this.otpInputs

        ?.first

        ?.nativeElement

        ?.focus();

    });

  }


  //=========================================================
  // Focus First OTP
  //=========================================================

  focusFirstOTP(): void {

    setTimeout(() => {

      this.otpInputs

        ?.first

        ?.nativeElement

        ?.focus();

    }, 150);

  }



  refreshCaptcha(): void {

    this.loadCaptcha();

  }
}