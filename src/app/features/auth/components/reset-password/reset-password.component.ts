import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  Validators,
  ValidationErrors,
  AbstractControl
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
  selector: 'app-reset-password',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './reset-password.component.html',

  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent
  extends ApiCommonService
  implements OnInit {

  private authService = inject(AuthService);

  resetPasswordForm!: FormGroup;

  isLoading = false;

  showPassword = false;

  showConfirmPassword = false;

  email = '';

  token = '';

  ngOnInit(): void {

    this.email =
      sessionStorage.getItem('resetEmail') || '';

    this.token =
      sessionStorage.getItem('resetToken') || '';

    if (!this.email) {

      this.router.navigate([
        '/forget-password'
      ]);

      return;

    }

    this.buildForm();

  }

  buildForm(): void {

    this.resetPasswordForm = this.fb.group({

      newPassword: [

        '',

        [

          Validators.required,

          Validators.minLength(8),

          Validators.pattern(

            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/

          )

        ]

      ],

      confirmPassword: [

        '',

        Validators.required

      ]

    },

      {

        validators:

          this.passwordMatchValidator

      });

  }

  passwordMatchValidator(

    control: AbstractControl

  ): ValidationErrors | null {

    const password =

      control.get('newPassword')?.value;

    const confirm =

      control.get('confirmPassword')?.value;

    return password === confirm

      ? null

      : {

        passwordMismatch: true

      };

  }

  get f() {

    return this.resetPasswordForm.controls;

  }

  resetPassword(): void {

    if (this.resetPasswordForm.invalid) {

      this.resetPasswordForm.markAllAsTouched();

      return;

    }

    this.isLoading = true;

    const payload = {

      email: this.email,

      token: this.token,

      newPassword:

        this.f['newPassword'].value,

      confirmPassword:

        this.f['confirmPassword'].value

    };

    this.authService

      .postDataWithoutFileUsingFromBodyData(

        payload,

        {

          action: 'reset-password'

        }

      )

      .subscribe({

        next: (response: any) => {

          this.isLoading = false;

          if (!response.success) {

            this.toastr.error(

              response.message ||

              'Unable To Reset Password'

            );

            return;

          }

          sessionStorage.removeItem(

            'resetEmail'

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

        error: (error) => {

          this.isLoading = false;

          this.toastr.error(

            error?.error?.message ||

            'Something went wrong.'

          );

        }

      });

  }

  togglePassword(): void {

    this.showPassword =

      !this.showPassword;

  }

  toggleConfirmPassword(): void {

    this.showConfirmPassword =

      !this.showConfirmPassword;

  }

}