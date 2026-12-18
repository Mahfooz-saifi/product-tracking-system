import {
  Component,
  inject,
  OnDestroy,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  AuthService
} from '../../../../core/services/auth.service';

import {
  ApiCommonService
} from '../../../../core/services/api-common.service';

@Component({
  selector: 'app-verify-otp',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './verify-otp.component.html',
  styleUrls: ['./verify-otp.component.css']
})
export class VerifyOtpComponent
  extends ApiCommonService
  implements OnInit, OnDestroy {

  private authService = inject(AuthService);

  verifyOtpForm!: FormGroup;

  isLoading = false;

  email = '';

  countdown = 60;

  canResend = false;

  private timer: any;

  ngOnInit(): void {

    this.email = sessionStorage.getItem('resetEmail') || '';

    if (!this.email) {

      this.router.navigate(['/forget-password']);

      return;

    }

    this.buildForm();

    this.startTimer();

  }

  ngOnDestroy(): void {

    if (this.timer) {

      clearInterval(this.timer);

    }

  }

  private buildForm(): void {

    this.verifyOtpForm = this.fb.group({

      otp: [

        '',

        [

          Validators.required,

          Validators.pattern(/^[0-9]{6}$/)

        ]

      ]

    });

  }

  get f() {

    return this.verifyOtpForm.controls;

  }

  verifyOtp(): void {

    if (this.verifyOtpForm.invalid) {

      this.verifyOtpForm.markAllAsTouched();

      return;

    }

    this.isLoading = true;

    const payload = {

      email: this.email,

      otp: this.verifyOtpForm.value.otp

    };

    this.authService

      .postDataWithoutFileUsingFromBodyData(

        payload,

        {

          action: 'verify-otp'

        }

      )

      .subscribe({

        next: (response: any) => {

          this.isLoading = false;

          if (!response?.success) {

            this.toastr.error(

              response?.message ||

              'Invalid OTP'

            );

            return;

          }

          sessionStorage.setItem(

            'resetToken',

            response?.msg?.token ?? ''

          );

          this.toastr.success(

            response?.message ||

            'OTP Verified Successfully'

          );

          this.router.navigate([

            '/reset-password'

          ]);

        },

        error: (error) => {

          this.isLoading = false;

          this.toastr.error(

            error?.error?.message ||

            'OTP Verification Failed'

          );

        }

      });

  }

  resendOtp(): void {

    this.canResend = false;

    this.countdown = 60;

    this.authService

      .postDataWithoutFileUsingFromBodyData(

        {

          email: this.email

        },

        {

          action: 'forgot-password'

        }

      )

      .subscribe({

        next: (response: any) => {

          this.toastr.success(

            response?.message ||

            'OTP Sent Successfully'

          );

          this.startTimer();

        },

        error: (error) => {

          this.toastr.error(

            error?.error?.message ||

            'Unable To Send OTP'

          );

          this.canResend = true;

        }

      });

  }

  private startTimer(): void {

    if (this.timer) {

      clearInterval(this.timer);

    }

    this.timer = setInterval(() => {

      if (this.countdown > 0) {

        this.countdown--;

      }

      if (this.countdown === 0) {

        this.canResend = true;

        clearInterval(this.timer);

      }

    }, 1000);

  }

}