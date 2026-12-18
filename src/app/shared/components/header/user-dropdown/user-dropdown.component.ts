import {
  Component,
  inject
} from '@angular/core';

import { DropdownComponent } from '../../ui/dropdown/dropdown.component';

import { CommonModule } from '@angular/common';

import {
  Router,
  RouterModule
} from '@angular/router';

import { DropdownItemTwoComponent } from '../../ui/dropdown/dropdown-item/dropdown-item.component-two';

import { AuthService } from '../../../../core/services/auth.service';

import { TokenService } from '../../../../core/models/token.service';

import { ToastrService } from 'ngx-toastr';

@Component({
  standalone: true,

  selector: 'app-user-dropdown',

  templateUrl: './user-dropdown.component.html',

  imports: [
    CommonModule,
    RouterModule,
    DropdownComponent,
    DropdownItemTwoComponent
  ]
})

export class UserDropdownComponent {

  // ==================================================
  // LOGIN TYPE
  // ==================================================

  loginType: string | null = null;


  // ==================================================
  // DROPDOWN
  // ==================================================

  isOpen = false;


  // ==================================================
  // SERVICES
  // ==================================================

  private authService =
    inject(AuthService);

  private tokenService =
    inject(TokenService);

  private router =
    inject(Router);

  private toastr =
    inject(ToastrService);


  // ==================================================
  // USER DETAILS
  // ==================================================

  userName = 'User';

  userEmail = '';


  // ==================================================
  // INIT
  // ==================================================

  ngOnInit(): void {

    // ----------------------------------------------
    // GET CURRENT USER
    // ----------------------------------------------

    const currentUser =
      this.authService.getCurrentUser();

    console.log(
      'CURRENT USER =>',
      currentUser
    );


    // ----------------------------------------------
    // GET LOGIN TYPE
    // ----------------------------------------------

    this.loginType =
      sessionStorage.getItem('loginType');

    console.log(
      'LOGIN TYPE =>',
      this.loginType
    );


    // ----------------------------------------------
    // USER NAME
    // ----------------------------------------------

    this.userName =
      currentUser?.name ||
      currentUser?.fullName ||
      currentUser?.userName ||
      currentUser?.username ||
      currentUser?.Name ||
      'User';


    // ----------------------------------------------
    // USER EMAIL
    // ----------------------------------------------

    this.userEmail =
      currentUser?.email ||
      currentUser?.Email ||
      '';
  }


  // ==================================================
  // TOGGLE DROPDOWN
  // ==================================================

  toggleDropdown(): void {

    this.isOpen =
      !this.isOpen;
  }


  // ==================================================
  // CLOSE DROPDOWN
  // ==================================================

  closeDropdown(): void {

    this.isOpen = false;
  }


  // ==================================================
  // LOGOUT
  // ==================================================

  logout(): void {

    // ----------------------------------------------
    // GET LATEST LOGIN TYPE
    // ----------------------------------------------
    // Fresh value lene ke liye sessionStorage se
    // dobara read kar rahe hain.

    const loginType =
      sessionStorage.getItem('loginType');

    console.log(
      'LOGIN TYPE =>',
      loginType
    );


    // ==================================================
    // SSO LOGIN
    // ==================================================

    if (
      loginType === 'SSO'
    ) {

      console.log(
        'SSO Logout - Redirecting To SSO Dashboard'
      );


      // --------------------------------------------
      // CLEAR APPLICATION TOKENS
      // --------------------------------------------

      this.tokenService.clearTokens();


      // --------------------------------------------
      // CLEAR CURRENT USER
      // --------------------------------------------

      this.authService.clearCurrentUser();


      // --------------------------------------------
      // CLEAR LOGIN TYPE
      // --------------------------------------------

      sessionStorage.removeItem(
        'loginType'
      );


      // --------------------------------------------
      // SUCCESS TOAST
      // --------------------------------------------

      this.toastr.success(
        'Logout Successful'
      );


      // --------------------------------------------
      // REDIRECT TO SSO DASHBOARD
      // --------------------------------------------

      window.location.href =
        'http://trtspl.com/KDA/SSO/admin/ssoDashboard';

      return;
    }


    // ==================================================
    // NORMAL LOGIN
    // ==================================================

    const refreshToken =
      this.tokenService.getRefreshToken();


    const payload = {

      refreshToken:
        refreshToken

    };


    // ==================================================
    // NORMAL LOGIN LOGOUT API
    // ==================================================

    this.authService

      .postDataWithoutFileUsingFromBodyData(
        payload,
        {
          action: 'logout'
        }
      )

      .subscribe({

        // ============================================
        // LOGOUT SUCCESS
        // ============================================

        next: (response) => {

          console.log(
            'Logout Success:',
            response
          );


          // ------------------------------------------
          // CLEAR APPLICATION TOKENS
          // ------------------------------------------

          this.tokenService.clearTokens();


          // ------------------------------------------
          // CLEAR CURRENT USER
          // ------------------------------------------

          this.authService.clearCurrentUser();


          // ------------------------------------------
          // CLEAR LOGIN TYPE
          // ------------------------------------------

          sessionStorage.removeItem(
            'loginType'
          );


          // ------------------------------------------
          // SUCCESS TOAST
          // ------------------------------------------

          this.toastr.success(
            'Logout Successful'
          );


          // ------------------------------------------
          // REDIRECT TO SIGN IN
          // ------------------------------------------

          this.router.navigate([
            '/signin'
          ]);

        },


        // ============================================
        // LOGOUT ERROR
        // ============================================

        error: (error) => {

          console.log(
            'Logout Error:',
            error
          );


          // ------------------------------------------
          // EVEN IF API FAILS,
          // CLEAR EVERYTHING LOCALLY
          // ------------------------------------------

          this.tokenService.clearTokens();

          this.authService.clearCurrentUser();

          sessionStorage.removeItem(
            'loginType'
          );


          // ------------------------------------------
          // REDIRECT TO SIGN IN
          // ------------------------------------------

          this.router.navigate([
            '/signin'
          ]);

        }

      });
  }
}

