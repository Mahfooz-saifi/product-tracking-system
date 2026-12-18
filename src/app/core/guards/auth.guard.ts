import {

  Injectable,
  inject

} from '@angular/core';

import {

  CanActivateFn,
  Router

} from '@angular/router';
import { TokenService } from '../models/token.service';


@Injectable({
  providedIn: 'root'
})

class AuthGuardService {

  private router =
    inject(Router);

  private tokenService =
    inject(TokenService);

 canActivate(): boolean {

  const token =
    this.tokenService
      .getAccessToken();

  // console.log(
  //   'Guard Token:',
  //   token
  // );

  if (!token) {

    this.router.navigate([
      '/signin'
    ]);

    return false;
  }

  try {

    const payload =
      JSON.parse(
        atob(
          token.split('.')[1]
        )
      );

    console.log(
      'JWT Claims:',
      payload
    );

    console.log(
      'User ID:',
      payload.userID
    );

    console.log(
      'User Name:',
      payload.userName
    );

    console.log(
      'Role ID:',
      payload.roleId
    );

    console.log(
      'Role:',
      payload.role
    );

  }
  catch (error) {

    console.error(
      'Invalid JWT',
      error
    );

  }

  return true;
}
}

export const authGuard:
CanActivateFn = () => {

  return inject(
    AuthGuardService
  ).canActivate();
};