import { Routes } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/layout/app-layout/app-layout.component';
import { authGuard } from '../../../core/guards/auth.guard';

export const adminRoutes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    // AUTH BYPASS: login wapas lagane ke liye niche wali line uncomment karein
    // canActivate: [authGuard],

    children: [

      {
        path: '',
        redirectTo: 'pt-dashboard',
        pathMatch: 'full'
      },

      // {
      //   path: 'dashboard',
      //   loadComponent: () =>
      //     import('../components/dashboard/dashboard.component')
      //       .then(c => c.DashboardComponent)
      // },


      // {
      //   path: 'forwordDepartment',
      //   loadComponent: () =>
      //     import('../../../shared/components/common/forword-department/forword-department.component')
      //       .then(c => c.ForwordDepartmentComponent)
      // },

         {
        path: 'patalWiseReport',
        loadComponent: () =>
          import('../../admin/components/patal-wise-report/patal-wise-report.component')
            .then(c => c.PatalWiseReportComponent)
      },

        {
        path: 'revertFile',
        loadComponent: () =>
          import('../../admin/components/revert-file/revert-file.component')
            .then(c => c.RevertFileComponent)
      },

           {
        path: 'addPatal',
        loadComponent: () =>
          import('../../admin/components/add-patal/add-patal.component')
            .then(c => c.AddPatalComponent)
      },
             {
        path: 'deletePatal',
        loadComponent: () =>
          import('../../admin/components/delete-patal/delete-patal.component')
            .then(c => c.DeletePatalComponent)
      },


       {
        path: 'registerDSc',
        loadComponent: () =>
          import('../../../shared/components/dsc/register-dsc/register-dsc/register-dsc.component')
            .then(c => c.RegisterDscComponent)
      },



      {
        path: 'pt-portal',
        loadComponent: () =>
          import('../product-tracking/components/portal/portal.component')
            .then(c => c.PtPortalComponent)
      },
      {
        path: 'pt-reports',
        loadComponent: () =>
          import('../product-tracking/components/reports/reports.component')
            .then(c => c.PtReportsComponent)
      },
      {
        path: 'pt-notifications',
        loadComponent: () =>
          import('../product-tracking/components/notifications/notifications.component')
            .then(c => c.PtNotificationsComponent)
      },
      {
        path: 'pt-dashboard',
        loadComponent: () =>
          import('../product-tracking/components/dashboard/dashboard.component')
            .then(c => c.PtDashboardComponent)
      },
      {
        path: 'pt-products',
        loadComponent: () =>
          import('../product-tracking/components/products/products.component')
            .then(c => c.PtProductsComponent)
      },
      {
        path: 'pt-barcodes',
        loadComponent: () =>
          import('../product-tracking/components/barcodes/barcodes.component')
            .then(c => c.PtBarcodesComponent)
      },
      {
        path: 'pt-scan',
        loadComponent: () =>
          import('../product-tracking/components/scan/scan.component')
            .then(c => c.PtScanComponent)
      },
      {
        path: 'pt-dispatch',
        loadComponent: () =>
          import('../product-tracking/components/dispatch/dispatch.component')
            .then(c => c.PtDispatchComponent)
      },
      {
        path: 'pt-receipt',
        loadComponent: () =>
          import('../product-tracking/components/receipt/receipt.component')
            .then(c => c.PtReceiptComponent)
      },
      {
        path: 'pt-transport',
        loadComponent: () =>
          import('../product-tracking/components/transport/transport.component')
            .then(c => c.PtTransportComponent)
      },
      {
        path: 'pt-invoices',
        loadComponent: () =>
          import('../product-tracking/components/invoices/invoices.component')
            .then(c => c.PtInvoicesComponent)
      },
      {
    path: 'pt-dashboard',
    loadComponent: () =>
      import('../../../features/admin/geofence/geofence-dashboard/geofence-dashboard.component')
        .then(m => m.GeofenceDashboardComponent)
  },

  {
    path: 'live-tracking',
    loadComponent: () =>
      import('../../../features/admin/geofence/live-tracking/live-tracking.component')
        .then(m => m.LiveTrackingComponent)
  },

  {
    path: 'work-master',
    loadComponent: () =>
      import('../../../features/admin/geofence/work-master/work-master.component')
        .then(m => m.WorkMasterComponent)
  },

  {
    path: 'tender-mapping',
    loadComponent: () =>
      import('../../../features/admin/geofence/tender-mapping/tender-mapping.component')
        .then(m => m.TenderMappingComponent)
  },

  {
    path: 'chainage-assignment',
    loadComponent: () =>
      import('../../../features/admin/geofence/chainage-assignment/chainage-assignment.component')
        .then(m => m.ChainageAssignmentComponent)
  },
  
  {
    path: 'mobile-app',
    loadComponent: () =>
      import('../../../features/admin/geofence/mobile-app/mobile-app.component')
        .then(m => m.MobileAppComponent)
  }

      ]
  },
  {
  path: '**',
  redirectTo: 'auth/login'
}
];