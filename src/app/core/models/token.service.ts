// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })

// export class TokenService {

//   // SAVE TOKENS

//   setTokens(
//     accessToken: string,
//     refreshToken: string
//   ): void {

//     // SAVE IN SESSION STORAGE

//     sessionStorage.setItem(
//       'accessToken',
//       accessToken
//     );

//     sessionStorage.setItem(
//       'refreshToken',
//       refreshToken
//     );

//     console.log(
//       'Tokens Saved Successfully'
//     );

//   }

//   // GET ACCESS TOKEN

//   getAccessToken():
//   string | null {

//     return sessionStorage.getItem(
//       'accessToken'
//     );

//   }

//   // GET REFRESH TOKEN

//   getRefreshToken():
//   string | null {

//     return sessionStorage.getItem(
//       'refreshToken'
//     );

//   }

//   // CLEAR TOKENS

//   clearTokens(): void {

//     sessionStorage.removeItem(
//       'accessToken'
//     );

//     sessionStorage.removeItem(
//       'refreshToken'
//     );

//     console.log(
//       'Tokens Cleared Successfully'
//     );

//   }

// }

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenService {

  // ============================================
  // SAVE TOKENS
  // ============================================

  setTokens(
    accessToken: string,
    refreshToken: string
  ): void {

    sessionStorage.setItem(
      'accessToken',
      accessToken
    );

    sessionStorage.setItem(
      'refreshToken',
      refreshToken
    );

    console.log(
      'Tokens Saved Successfully'
    );

  }


  // ============================================
  // GET ACCESS TOKEN
  // ============================================

  getAccessToken(): string | null {

    return sessionStorage.getItem(
      'accessToken'
    );

  }


  // ============================================
  // GET REFRESH TOKEN
  // ============================================

  getRefreshToken(): string | null {

    return sessionStorage.getItem(
      'refreshToken'
    );

  }


  // ============================================
  // CLEAR TOKENS
  // ============================================

  clearTokens(): void {

    sessionStorage.removeItem(
      'accessToken'
    );

    sessionStorage.removeItem(
      'refreshToken'
    );

    console.log(
      'Tokens Cleared Successfully'
    );

  }

}