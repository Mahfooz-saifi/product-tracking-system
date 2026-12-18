import {
  CommonModule
} from '@angular/common';

import {
  Component,
  ElementRef,
  QueryList,
  ViewChildren,
  ChangeDetectorRef,
  OnInit,
  inject
} from '@angular/core';

import {
  NavigationEnd,
  Router,
  RouterModule
} from '@angular/router';

import {
  combineLatest,
  Subscription
} from 'rxjs';

import { SidebarService } from '../../services/sidebar.service';
import { SafeHtmlPipe } from '../../pipe/safe-html.pipe';
import { SidebarWidgetComponent } from './app-sidebar-widget.component';
import { AuthService } from '../../../core/services/auth.service';

type NavItem = {
  name: string;
  icon: string;
  path?: string;
  subItems?: {
    name: string;
    path: string;
  }[];
};

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    RouterModule,
    SafeHtmlPipe,
    SidebarWidgetComponent
  ],
  templateUrl: './app-sidebar.component.html',
})

export class AppSidebarComponent implements OnInit {

  private authService = inject(AuthService);

  // CURRENT USER ROLE
  userRole: string = '';

  // CURRENT USER DEPARTMENT
  departmentName: string = '';
  departmentId: any;
  navItems: NavItem[] = [];

  othersItems: NavItem[] = [];

  openSubmenu: string | null | number = null;

  subMenuHeights: { [key: string]: number } = {};

  @ViewChildren('subMenu')
  subMenuRefs!: QueryList<ElementRef>;

  readonly isExpanded$;
  readonly isMobileOpen$;
  readonly isHovered$;

  private subscription: Subscription = new Subscription();

  constructor(
    public sidebarService: SidebarService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

    this.isExpanded$ = this.sidebarService.isExpanded$;
    this.isMobileOpen$ = this.sidebarService.isMobileOpen$;
    this.isHovered$ = this.sidebarService.isHovered$;
  }

  ngOnInit(): void {


    // GET CURRENT USER


    const currentUser =
      this.authService.getCurrentUser();

    console.log(
      'CURRENT USER =>',
      currentUser
    );

    const role =

      // AUTH BYPASS: login ke bina URL ke hisab se role (menu dikhane ke liye)
      // currentUser?.roleId  || '';
      currentUser?.roleId  || (
        location.pathname.includes('/patalOfficer') ? '2' :
        location.pathname.includes('/dmOperator') ? '3' : '1'
      );

    this.userRole = role
      .toLowerCase()
      .replace(/\s+/g, '-')
      .trim();

    console.log(
      'FINAL ROLE =>',
      this.userRole
    );


    // // GET DEPARTMENT NAME


    this.departmentId =
      currentUser?.departmentId ?? 0;

    console.log(
      'DEPARTMENT ID =>',
      this.departmentId
    );

    // DM ADMIN NAV ITEMS
 this.departmentName =
        currentUser?.departmentName ||
        currentUser?.DepartmentName ||
        currentUser?.department ||
        currentUser?.Department ||
        'Department';


        console.log('departmentName?>>>>>?>?>??>', this.departmentName)
    if (

      this.userRole == '1'

    ) {
    
      this.navItems = [

        {
          icon: `
        <svg width="20" height="20"
          fill="currentColor"
          viewBox="0 0 24 24">

          <path
            d="M3 13h8V3H3v10zm10 8h8V11h-8v10zM3 21h8v-6H3v6zm10-18v6h8V3h-8z"/>

        </svg>
        `,

          name: 'Dashboard',

          subItems: [

            // {
            //   name: 'Admin Dashboard',
            //   path: '/admin'
            // },
              {
              name: 'PT-Dashboard',
              path: '/admin/pt-dashboard'
            },

          ]
        },


  //        {
  //         icon: `
  //   <svg width="20"
  //        height="20"
  //        fill="currentColor"
  //        viewBox="0 0 24 24">

  //     <path
  //       d="M3 5h18v14H3V5zm2 2v10h14V7H5zm2 2h4v2H7V9zm0 4h10v2H7v-2z"/>

  //   </svg>
  // `,

  //         name: 'GeoFence',

  //         subItems: [
            
  //           // {
  //           //   name: 'Revert File To Patal For Re-Resolution',
  //           //   path: '/admin/patalWiseReport'
  //           // }

  //           // {
  //           //   name: 'Add Patal',
  //           //   path: '/admin/addPatal'
  //           // },

  //           // {
  //           //   name: 'Revert File',
  //           //   path: '/admin/revertFile'
  //           // },
            
  //           //  {
  //           //   name: 'Delayed patal file',
  //           //   path: '/admin/deletePatal'
  //           // },

  //             {
  //             name: 'live-tracking',
  //             path: '/admin/live-tracking'
  //           },
  //             {
  //             name: 'work-master',
  //             path: '/admin/work-master'
  //           },
  //             {
  //             name: 'tender-mapping',
  //             path: '/admin/tender-mapping'
  //           },
  //             {
  //             name: 'chainage-assignment',
  //             path: '/admin/chainage-assignment'
  //           },
            
 
  //         ]
  //       },
      
// {
//   icon: `
//     <svg width="20"
//          height="20"
//          fill="currentColor"
//          viewBox="0 0 24 24">
//       <path
//         d="M3 5h18v14H3V5zm2 2v10h14V7H5zm2 2h4v2H7V9zm0 4h10v2H7v-2z"/>
//     </svg>
//   `,

//   name: 'Mobile Application',

//   subItems: [
//     {
//       name: 'Mobile App',
//       path: '/admin/mobile-app'
//     }
//   ]
// }

  //       {
  //         icon: `
  //   <svg width="20"
  //        height="20"
  //        fill="currentColor"
  //        viewBox="0 0 24 24">

  //     <path
  //       d="M3 5h18v14H3V5zm2 2v10h14V7H5zm2 2h4v2H7V9zm0 4h10v2H7v-2z"/>

  //   </svg>
  // `,

  //         name: 'Reports',

  //         subItems: [
            
  //           {
  //             name: 'Patal Wise Report',
  //             path: '/admin/patalWiseReport'
  //           },
              

  //         ]
  //       },
      
    
       
      ];

      // PRODUCT TRACKING MENU
      this.navItems.push({
        icon: this.navItems[0].icon,
        name: 'Product Tracking',
        subItems: [
            { name: 'Role Portals', path: '/admin/pt-portal' },
            { name: 'Reports', path: '/admin/pt-reports' },
            { name: 'Notifications', path: '/admin/pt-notifications' },
            { name: 'PT Dashboard', path: '/admin/pt-dashboard' },
            { name: 'Product Registration', path: '/admin/pt-products' },
            { name: 'Barcode Labels', path: '/admin/pt-barcodes' },
            { name: 'Scan and Verify', path: '/admin/pt-scan' },
            { name: 'Dispatch', path: '/admin/pt-dispatch' },
            { name: 'Receipt Confirmation', path: '/admin/pt-receipt' },
            { name: 'Transporter Jobs', path: '/admin/pt-transport' },
            { name: 'Invoice and Payment', path: '/admin/pt-invoices' },
        ]
      });

      // console.log(
      //   'ADMIN NAV ITEMS =>',
      //   this.navItems
      // );

    }


    // Patal Officer



  


 // Patal Officer



  


    else if (

      this.userRole == '2' 
    

    ) {

    
      // console.log(
      //   'DEPARTMENT NAME ====================================>',
      //   this.departmentName
      // );

      this.navItems = [

  
  {
          icon: `
        <svg width="20" height="20"
          fill="currentColor"
          viewBox="0 0 24 24">

          <path
            d="M3 13h8V3H3v10zm10 8h8V11h-8v10zM3 21h8v-6H3v6zm10-18v6h8V3h-8z"/>

        </svg>
        `,

          name: 'Dashboard',

          subItems: [

            {
              name: 'Patal Dashboard',
              path: '/patalOfficer'
            }

          ]
        },


         {
          icon: `
    <svg width="20"
         height="20"
         fill="currentColor"
         viewBox="0 0 24 24">

      <path
        d="M3 5h18v14H3V5zm2 2v10h14V7H5zm2 2h4v2H7V9zm0 4h10v2H7v-2z"/>

    </svg>
  `,

          name: 'Action',

          subItems: [
            
            // {
            //   name: 'Revert File To Patal For Re-Resolution',
            //   path: '/admin/patalWiseReport'
            // }




              {
              name: 'Update File Status',
              path: '/patalOfficer/updatePatalResolution'
            },
           
            // {
            //   name: 'Add Patal',
            //   path: '/admin/addPatal'
            // },

            // {
            //   name: 'Revert File',
            //   path: '/admin/revertFile'
            // },
            
            //  {
            //   name: 'Delayed patal file',
            //   path: '/admin/deletePatal'
            // },
 
          ]
        },
      


        {
          icon: `
    <svg width="20"
         height="20"
         fill="currentColor"
         viewBox="0 0 24 24">

      <path
        d="M3 5h18v14H3V5zm2 2v10h14V7H5zm2 2h4v2H7V9zm0 4h10v2H7v-2z"/>

    </svg>
  `,

          name: 'Reports',

          subItems: [



              {
              name: 'Assigned File',
              path: '/patalOfficer/assignedPatal'
            },
            
            // {
            //   name: 'Patal Wise Report',
            //   path: '/admin/patalWiseReport'
            // },
              

          ]
        },

        // {
        //   icon: `
        // <svg width="20" height="20"
        //   fill="currentColor"
        //   viewBox="0 0 24 24">

        //   <path
        //     d="M19 3H5c-1.1 0-2 .9-2 2v14l4-4h12c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>

        // </svg>
        // `,

        //   name: 'DSC',

        //   subItems: [

        //     {
        //       name: 'Register-DSC',
        //       path: '/sub-admin/registerDSc'
        //     },


        //   ]
        // },


        // REPORTS


        // {
        //   icon: `
        //   <svg width="20" height="20"
        //     fill="currentColor"
        //     viewBox="0 0 24 24">

        //     <path
        //       d="M5 3h14v18H5V3zm2 2v14h10V5H7z"/>

        //   </svg>
        //   `,

        //   name: 'Reports',

        //   subItems: [

        //     {
        //       name: 'Department Reports',
        //       path: '/sub-admin/reports'
        //     }

        //   ]
        // }

      ];

      // console.log(
      //   'SUB ADMIN NAV ITEMS =>',
      //   this.navItems
      // );

    }





    //dm operator


     else   if (

      this.userRole == '3'

    ) {
      this.navItems = [

        // {
        //   icon: `
        // <svg width="20" height="20"
        //   fill="currentColor"
        //   viewBox="0 0 24 24">

        //   <path
        //     d="M3 13h8V3H3v10zm10 8h8V11h-8v10zM3 21h8v-6H3v6zm10-18v6h8V3h-8z"/>

        // </svg>
        // `,

        //   name: 'Dashboard',

        //   subItems: [

        //     {
        //       name: 'Dashboard',
        //       path: '/dmOperator/dashboard'
        //     }

        //   ]
        // },


        {
          icon: `
    <svg width="20"
         height="20"
         fill="currentColor"
         viewBox="0 0 24 24">

      <path
        d="M3 5h18v14H3V5zm2 2v10h14V7H5zm2 2h4v2H7V9zm0 4h10v2H7v-2z"/>

    </svg>
  `,

          name: 'Patal File And Report',

          subItems: [

            {
              name: 'Upload E-Office File', 
              path: 'patalCsv'
            },
              {
              name: 'File Report',
              path: '/dmOperator/patalReport'
            }
            // {
            //   name: 'Applicant Form',
            //   path: '/dmOperator/applicantUser'
            // }

          ]
        },
      

      
      ];

    
    }


    // NO ROLE FOUND


    else {

      this.navItems = [];

      console.log(
        'NO VALID ROLE FOUND'
      );

    }


    // ROUTER EVENTS


    this.subscription.add(

      this.router.events.subscribe(event => {

        if (event instanceof NavigationEnd) {

          this.setActiveMenuFromRoute(
            this.router.url
          );

        }

      })

    );


    // INITIAL ACTIVE MENU


    this.setActiveMenuFromRoute(
      this.router.url
    );

  }

  ngOnDestroy(): void {

    this.subscription.unsubscribe();
  }

  isActive(path: string): boolean {

    return this.router.url === path;
  }

  toggleSubmenu(section: string, index: number) {

    const key = `${section}-${index}`;

    if (this.openSubmenu === key) {

      this.openSubmenu = null;

      this.subMenuHeights[key] = 0;

    } else {

      this.openSubmenu = key;

      setTimeout(() => {

        const el = document.getElementById(key);

        if (el) {

          this.subMenuHeights[key] = el.scrollHeight;

          this.cdr.detectChanges();
        }

      });

    }
  }

  onSidebarMouseEnter() {

    this.isExpanded$
      .subscribe(expanded => {

        if (!expanded) {

          this.sidebarService.setHovered(true);
        }

      }).unsubscribe();
  }

  private setActiveMenuFromRoute(currentUrl: string) {

    const menuGroups = [
      {
        items: this.navItems,
        prefix: 'main'
      }
    ];

    menuGroups.forEach(group => {

      group.items.forEach((nav, i) => {

        if (nav.subItems) {

          nav.subItems.forEach(subItem => {

            if (currentUrl === subItem.path) {

              const key = `${group.prefix}-${i}`;

              this.openSubmenu = key;

              setTimeout(() => {

                const el = document.getElementById(key);

                if (el) {

                  this.subMenuHeights[key] =
                    el.scrollHeight;

                  this.cdr.detectChanges();
                }

              });

            }

          });

        }

      });

    });

  }

  onSubmenuClick() {

    this.isMobileOpen$
      .subscribe(isMobile => {

        if (isMobile) {

          this.sidebarService
            .setMobileOpen(false);
        }

      }).unsubscribe();

  }

}