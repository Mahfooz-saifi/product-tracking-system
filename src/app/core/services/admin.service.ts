// import { inject, Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { environment } from '../../../environments/environment';
// import { EndPointCommon } from '../models/apiCommon.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class AdminService {

//   private http = inject(HttpClient);

//   private apiUrl = environment.apiUrl;

//   private complaintFormEndpoint = `${this.apiUrl}/Admin/complaintForm`;

//   private analyzeComplaintEndpoint = `${this.apiUrl}/apiCommon/analyzeComplaint`;

//   private apiCommon =
//     `${this.apiUrl}/Admin`;
//     // private forwardDMToDepartment =
//     // `${this.apiUrl}/Admin/forwardDMToDepartment`;

//   getWithPost(payload?: any, endPoint?: EndPointCommon): Observable<any> {

//     return this.http.post<any>(
//       this.apiCommon+'/'+endPoint?.action,
//       payload
//     );
//   }

//     // GET ALL DEPARTMENTS
// getWithGet(payload?: any,endPoint?: EndPointCommon) {

//    const params =payload; //{
//   //   procedureNo: payload.procedureNo,
//   //   // zoneId: filter.zoneId,
//   //   // districtId: filter.districtId,
//   //   // assemblyId: filter.assemblyId,
//   //   FilterNo: payload.FilterNo
//   // };

//   return this.http.get(
//      this.apiCommon+'/'+endPoint?.action,
//     { params }
//   );
// }


// //post From FromForm
// postDataWithFileUsingFromFormData( formData?: FormData,endPoint?: EndPointCommon): Observable<any> {

//   return this.http.post(

//       this.apiCommon+'/'+endPoint?.action,
//     formData
//   );
// }


// //post From FromBody
// postDataWithoutFileUsingFromBodyData(payload: any,endPoint?: EndPointCommon): Observable<any> {

//     return this.http.post<any>(
//        this.apiCommon+'/'+endPoint?.action,
//        payload
//     );
// }

// }

import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EndPointCommon } from '../models/apiCommon.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  private apiCommon = `${this.apiUrl}/Admin`;

  // private forwardDMToDepartment =
  // `${this.apiUrl}/Admin/forwardDMToDepartment`;

  
  // POST
  

  getWithPost(
    payload?: any,
    endPoint?: EndPointCommon
  ): Observable<any> {

    return this.http.post<any>(
      `${this.apiCommon}/${endPoint?.action}`,
      payload
    );
  }

  
  // GET
  

  getWithGet(
    payload?: any,
    endPoint?: EndPointCommon
  ): Observable<any> {

    const params = payload;

    //{
    //   procedureNo: payload.procedureNo,
    //   // zoneId: filter.zoneId,
    //   // districtId: filter.districtId,
    //   // assemblyId: filter.assemblyId,
    //   FilterNo: payload.FilterNo
    // };

    return this.http.get<any>(
      `${this.apiCommon}/${endPoint?.action}`,
      { params }
    );
  }

  
  // POST FORM-DATA
  

  postDataWithFileUsingFromFormData(
    formData: FormData,
    endPoint?: EndPointCommon
  ): Observable<any> {

    return this.http.post<any>(
      `${this.apiCommon}/${endPoint?.action}`,
      formData
    );
  }

  
  // POST BODY DATA
  

  postDataWithoutFileUsingFromBodyData(
    payload: any,
    endPoint?: EndPointCommon
  ): Observable<any> {

    return this.http.post<any>(
      `${this.apiCommon}/${endPoint?.action}`,
      payload
    );
  }
}