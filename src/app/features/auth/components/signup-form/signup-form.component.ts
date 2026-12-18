import { Component, inject, OnDestroy, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { JsonPipe } from "@angular/common";
import { ApiCommonService } from "../../../../core/services/api-common.service";
import { AuthService } from "../../../../core/services/auth.service";

@Component({
  standalone: true,
  selector: "app-signup-form",
  imports: [ReactiveFormsModule, RouterModule, FormsModule],
  templateUrl: "./signup-form.component.html",
  styleUrls: ["./signup-form.component.css"],
})
export class SignupFormComponent extends ApiCommonService implements OnInit, OnDestroy{
  private authService = inject(AuthService);
  isLoading = false;

  //=========================================================
  // Captcha
  //=========================================================

  captchaImage = "";

  countdown = 30;

  canResend = false;

  timer: any;

  signUpForm!: FormGroup;
  otpVerified!: boolean;

  ngOnInit(): void {
    this.createForm();
     this.loadCaptcha();
  }

private createForm(): void {

  this.signUpForm = this.fb.group({

    fName: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]
    ],

    lName: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]
    ],

    mobileNo: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[6-9]\d{9}$/)
      ]
    ],

    otp: [
      '',
      [
        Validators.required,
        Validators.pattern(/^\d{6}$/)
      ]
    ],

    captcha: [
      '',
      Validators.required
    ]

  });

}
  //=========================================================
  // Send OTP
  //=========================================================
get f() {
  return this.signUpForm.controls;
}


sendOtp(): void {

  if (this.f['mobileNo'].invalid || this.f['captcha'].invalid) {

    this.signUpForm.markAllAsTouched();

    return;

  }

  this.isLoading = true;

  const payload = {

    mobileNo: this.f['mobileNo'].value.trim(),

    captcha: this.f['captcha'].value,

   // captchaId: this.captchaId

  };

  this.authService
    .postDataWithoutFileUsingFromBodyData(payload, {
      action: 'send-signup-otp'
    })
    .subscribe({

      next: (response: any) => {

        this.isLoading = false;

        if (!response.success) {

          this.toastr.error(response.message);

          this.loadCaptcha();

          this.f['captcha'].setValue('');

          return;

        }

        this.toastr.success(response.message);

        this.startTimer();

        this.f['otp'].setValue('');

        this.f['captcha'].setValue('');

        this.loadCaptcha();

      },

      error: (err) => {

        this.isLoading = false;

        this.toastr.error(err.error?.message ?? 'Unable to send OTP');

        this.loadCaptcha();

      }

    });

}

  //=========================================================
  // Focus First OTP
  //=========================================================

  // focusFirstOTP(): void {
  //   setTimeout(() => {
  //     this.otpInputs?.first?.nativeElement?.focus();
  //   }, 150);
  // }
  //=========================================================
  // Verify OTP
  //=========================================================

verifyOtp(): void {

  if (this.f['otp'].invalid) {

    this.f['otp'].markAsTouched();

    return;

  }

  this.isLoading = true;

  const payload = {

    mobileNo: this.f['mobileNo'].value.trim(),

    otp: this.f['otp'].value

  };

  // this.authService.verifyOtp(payload).subscribe({

  //   next: (response: any) => {

  //     this.isLoading = false;

  //     if (!response.success) {

  //       this.toastr.error(response.message);

  //       return;

  //     }

  //     this.otpVerified = true;

  //     this.toastr.success(response.message);

  //   },

  //   error: (err) => {

  //     this.isLoading = false;

  //     this.toastr.error(err.error?.message ?? 'OTP Verification Failed');

  //   }

  // });

}
  //=========================================================
  // Resend OTP
  //=========================================================

resendOtp(): void {

  this.canResend = false;

  const payload = {

    mobileNo: this.f['mobileNo'].value.trim()

  };

  this.authService
    .postDataWithoutFileUsingFromBodyData(payload, {
      action: 'resend-signup-otp'
    })
    .subscribe({

      next: (response: any) => {

        if (!response.success) {

          this.canResend = true;

          this.toastr.error(response.message);

          return;

        }

        this.toastr.success(response.message);

        this.startTimer();

        this.f['otp'].setValue('');

      },

      error: (err) => {

        this.canResend = true;

        this.toastr.error(err.error?.message);

      }

    });

}

  //=========================================================
  // Start OTP Timer
  //=========================================================

 startTimer(): void {

  clearInterval(this.timer);

  this.canResend = false;

  this.countdown = 30;

  this.timer = setInterval(() => {

    if (this.countdown > 0) {

      this.countdown--;

    } else {

      clearInterval(this.timer);

      this.canResend = true;

    }

  }, 1000);

}
  //=========================================================
  // Load Captcha
  //=========================================================

 loadCaptcha(): void {

  this.authService.getWithGet({}, {

    action: 'get-captcha'

  }).subscribe({

    next: (res: any) => {

      this.captchaImage = res.captchaImg;

     // this.captchaId = res.captchaId;

    },

    error: () => {

      this.toastr.error('Unable to load captcha.');

    }

  });

}

refreshCaptcha(): void {

  this.loadCaptcha();

}

 

onSubmit(): void {

  if (this.signUpForm.invalid) {

    this.signUpForm.markAllAsTouched();

    return;

  }

  if (!this.otpVerified) {

    this.toastr.error('Please verify OTP first.');

    return;

  }

  const payload = this.signUpForm.value;

  console.log(payload);

  // Signup API

}


ngOnDestroy(): void {

  clearInterval(this.timer);

}
}
