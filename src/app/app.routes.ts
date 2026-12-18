import { Routes } from '@angular/router';

export const routes: Routes = [

  // ======================================================
  // AUTH MODULE
  // ======================================================

  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/routes/auth.routes')
        .then(r => r.authRoutes)
  },


  // ======================================================
  // SSO CALLBACK
  // ======================================================

  {
    path: 'sso/callback',
    loadComponent: () =>
      import('./features/auth/components/sso-callback/sso-callback.component')
        .then(c => c.SsoCallbackComponent)
  },


  // ======================================================
  // VERIFY OTP
  // ======================================================

  {
    path: 'verify-otp',
    loadComponent: () =>
      import('./features/auth/components/verify-otp/verify-otp.component')
        .then(c => c.VerifyOtpComponent)
  },


  // ======================================================
  // RESET PASSWORD
  // ======================================================

  {
    path: 'reset-password',
    loadComponent: () =>
      import('./features/auth/components/reset-password/reset-password.component')
        .then(c => c.ResetPasswordComponent)
  },


  // ======================================================
  // ADMIN
  // ======================================================

  {
    path: 'admin',
    loadChildren: () =>
      import('./features/admin/routes/admin.routes')
        .then(r => r.adminRoutes)
  },


  // ======================================================
  // PATAL OFFICER
  // ======================================================

  {
    path: 'patalOfficer',
    loadChildren: () =>
      import('./features/patalOfficer/routes/patalOfficer.routes')
        .then(r => r.patalOfficerRoutes)
  },


  // ======================================================
  // DM OPERATOR
  // ======================================================

  {
    path: 'dmOperator',
    loadChildren: () =>
      import('./features/dmOperator/routes/dmOperator.routes')
        .then(r => r.dmOperatorRoutes)
  },


  // ======================================================
  // 404
  // ======================================================

  {
    path: '404',
    loadComponent: () =>
      import('./pages/other-page/not-found/not-found.component')
        .then(c => c.NotFoundComponent)
  },


  // ======================================================
  // DEFAULT
  // ======================================================

  {
    path: '',
    // AUTH BYPASS: login wapas lagane ke liye neeche wali line uncomment karein aur 'admin' wali hata dein
    // redirectTo: 'auth/login',
    redirectTo: 'admin',
    pathMatch: 'full'
  },


  // ======================================================
  // WILDCARD
  // ======================================================

  {
    path: '**',
    redirectTo: 'auth/login'
  }

];