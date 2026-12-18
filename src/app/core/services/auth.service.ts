import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EndPointCommon } from '../models/apiCommon.model';
import { ForgotPasswordRequest, ForgotPasswordResponse, ResetPasswordRequest, ResetPasswordResponse, VerifyOtpRequest, VerifyOtpResponse } from '../../features/auth/components/forget-password/forgetModal';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;



  private currentUser:any = null;

  
  //private complaintFormEndpoint = `${this.apiUrl}/Admin/complaintForm`;

  //private analyzeComplaintEndpoint = `${this.apiUrl}/apiCommon/analyzeComplaint`;

  private apiCommon =
    `${this.apiUrl}/Auth`;
    // private forwardDMToDepartment =
    // `${this.apiUrl}/Admin/forwardDMToDepartment`;

  getWithPost(payload?: any, endPoint?: EndPointCommon): Observable<any> {

    return this.http.post<any>(
      this.apiCommon+'/'+endPoint?.action,
      payload
    );
  }



  // sso 

exchangeSsoCode(code: string): Observable<any> {

  return this.http.post<any>(
    `${this.apiUrl}/sso/exchange`,
    {
      code
    }
  );
}

    // GET ALL DEPARTMENTS
getWithGet(payload?: any,endPoint?: EndPointCommon) {

   const params =payload; //{
  //   procedureNo: payload.procedureNo,
  //   // zoneId: filter.zoneId,
  //   // districtId: filter.districtId,
  //   // assemblyId: filter.assemblyId,
  //   FilterNo: payload.FilterNo
  // };

  return this.http.get(
     this.apiCommon+'/'+endPoint?.action,
    { params }
  );
}




//post From FromForm
postDataWithFileUsingFromFormData( formData?: FormData,endPoint?: EndPointCommon): Observable<any> {

  return this.http.post(

      this.apiCommon+'/'+endPoint?.action,
    formData
  );
}


//post From FromBody
postDataWithoutFileUsingFromBodyData(payload: any,endPoint?: EndPointCommon): Observable<any> {

    return this.http.post<any>(
       this.apiCommon+'/'+endPoint?.action,
       payload
    );
}





forgotPassword(payload: ForgotPasswordRequest) {
  return this.postDataWithoutFileUsingFromBodyData(
    payload,
    {
      action: 'forgot-password'
    }
  );
}

verifyOtp(payload: VerifyOtpRequest) {
  return this.postDataWithoutFileUsingFromBodyData(
    payload,
    {
      action: 'verify-otp'
    }
  );
}

resetPassword(payload: ResetPasswordRequest) {
  return this.postDataWithoutFileUsingFromBodyData(
    payload,
    {
      action: 'reset-password'
    }
  );
}


// login(payload: any):
//   Observable<any> {

//     return this.http.post(

//       `${this.apiUrl}/Auth/login`,

//       payload
//     );

//   }

  
  // LOGOUT API
  

  // logout(payload: any):
  // Observable<any> {

  //   return this.http.post(

  //     `${this.apiUrl}/Auth/logout`,

  //     payload
  //   );

  // }

  
  // REFRESH TOKEN API
  

  // refreshToken(
  //   refreshToken: string
  // ): Observable<any> {

  //   return this.http.post(

  //     `${this.apiUrl}/Auth/refresh-token`,

  //     {
  //       refreshToken
  //     }

  //   );

  // }

  
  // SAVE USER
  

  setCurrentUser(
    user: any
  ): void {

    // SAVE IN MEMORY

    this.currentUser = user;

    // SAVE IN SESSION STORAGE

    sessionStorage.setItem(

      'currentUser',

      JSON.stringify(user)

    );

    console.log(
      'Current User Saved:=======================',
      user
    );

  }

  
  // GET USER
  

  getCurrentUser(): any {

    // CHECK MEMORY FIRST

    if (this.currentUser) {

      return this.currentUser;

    }

    // CHECK SESSION STORAGE

    const user =
      sessionStorage.getItem(
        'currentUser'
      );

    if (user) {

      this.currentUser =
        JSON.parse(user);

      return this.currentUser;

    }

    return null;

  }

  
  // CLEAR USER
  

  clearCurrentUser(): void {

    // CLEAR MEMORY

    this.currentUser = null;

    // CLEAR SESSION STORAGE

    sessionStorage.removeItem(
      'currentUser'
    );

    console.log(
      'Current User Cleared'
    );

  }

 

}