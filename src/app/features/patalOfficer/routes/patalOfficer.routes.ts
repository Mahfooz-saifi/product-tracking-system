import { Routes } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/layout/app-layout/app-layout.component';
import { authGuard } from '../../../core/guards/auth.guard';

export const patalOfficerRoutes: Routes = [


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
        path: 'assignedPatal',
        loadComponent: () =>
          import('../components/assigned-patal/assigned-patal.component')
            .then(c => c.AssignedPatalComponent)
      },
  {
        path: 'updatePatalResolution',
        loadComponent: () =>
          import('../components/upadate-patal-resolution-file/upadate-patal-resolution-file.component')
            .then(c => c.UpadatePatalResolutionFileComponent)
      },


       {
        path: 'patalWiseDocUpload',
        loadComponent: () =>
          import('../components/patal-wise-upload-doc/patal-wise-upload-doc.component')
            .then(c => c.PatalWiseUploadDocComponent)
      },

      //    {
      //   path: 'patalWiseReport',
      //   loadComponent: () =>
      //     import('../components/patal-wise-report/patal-wise-report.component')
      //       .then(c => c.PatalWiseReportComponent)
      // },

      // {
      //   path: 'patalCsv',
      //   loadComponent: () =>
      //     import('../components/patal-csv/patal-csv.component')
      //       .then(c => c.PatalCsvComponent)
      // },

      //  {
      //   path: 'patalReport',
      //   loadComponent: () =>
      //     import('../components/patal-report/patal-report.component')
      //       .then(c => c.PatalReportComponent)
      // },
     

//  {
//         path: '',
//         loadComponent: () =>
//           import('../components/assigned-complaints/assigned-complaints.component')
//             .then(c => c.AssignedComplaintsComponent)
//       },

//        {
//         path: 'dashboard',
//         loadComponent: () =>
//           import('../components/assigned-complaints/assigned-complaints.component')
//             .then(c => c.AssignedComplaintsComponent)
//       },

        {
        path: 'registerDSc',
        loadComponent: () =>
          import('../../../shared/components/dsc/register-dsc/register-dsc/register-dsc.component')
            .then(c => c.RegisterDscComponent)
      },

    ]
  },
   {
  path: '**',
  redirectTo: 'auth/login'
}


];