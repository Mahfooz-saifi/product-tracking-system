import { Routes } from '@angular/router';

export const authRoutes: Routes = [

  {
    path: 'login',
    loadComponent: () =>
      import('../components/signin-form/signin-form.component')
        .then(c => c.SigninFormComponent)
  },
{
    path: 'public-user',
    loadComponent: () =>
      import('../components/signup-form/signup-form.component')
        .then(c => c.SignupFormComponent)
  },
  // {
  //   path: 'forgot-password',
  //   loadComponent: () =>
  //     import('../components/signin-form/signin-form.component')
  //       .then(c => c.ForgotPasswordComponent)
  // },

   {
    path: 'login/forget-password',
    loadComponent: () =>
      import('../components/forget-password/forget-password.component')
        .then(c => c.ForgetPasswordComponent)
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];