import { Routes } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/layout/app-layout/app-layout.component';
import { authGuard } from '../../../core/guards/auth.guard';

export const dmOperatorRoutes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    // AUTH BYPASS: login wapas lagane ke liye niche wali line uncomment karein
    // canActivate: [authGuard],

    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },


        {
        path: 'dashboard',
        loadComponent: () =>
          import('../components/dashboard/dashboard.component')
            .then(c => c.DashboardComponent)
      },

      {
        path: 'patalCsv',
        loadComponent: () =>
          import('../components/patal-csv/patal-csv.component')
            .then(c => c.PatalCsvComponent)
      },

       {
        path: 'patalReport',
        loadComponent: () =>
          import('../components/patal-report/patal-report.component')
            .then(c => c.PatalReportComponent)
      },
      //  {
      //   path: 'registerDSc',
      //   loadComponent: () =>
      //     import('../../../shared/components/dsc/register-dsc/register-dsc/register-dsc.component')
      //       .then(c => c.RegisterDscComponent)
      // },

      // {
      //   path: 'applicantUser',
      //   loadComponent: () => import('../components/applicant-form/applicant-form.component').then(c => c.ApplicantFormComponent)
      // }

    ]
  },
  {
  path: '**',
  redirectTo: 'auth/login'
}
];