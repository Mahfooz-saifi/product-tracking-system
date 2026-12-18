import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EndPointCommon } from '../models/apiCommon.model';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';




@Injectable({
  providedIn: 'root'
})
export class ApiCommonService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  protected toastr = inject(ToastrService);
  protected fb = inject(FormBuilder)
  protected router = inject(Router)



  
  //private complaintFormEndpoint = `${this.apiUrl}/Admin/complaintForm`;

  //private analyzeComplaintEndpoint = `${this.apiUrl}/apiCommon/analyzeComplaint`;

  private apiCommon =
    `${this.apiUrl}/apiCommon`;
    // private forwardDMToDepartment =
    // `${this.apiUrl}/Admin/forwardDMToDepartment`;

  getWithPost(payload?: any, endPoint?: EndPointCommon): Observable<any> {

    return this.http.post<any>(
      this.apiCommon+'/'+endPoint?.action,
      payload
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




showValidationError(
  form: FormGroup,
  messages: Record<string, string>
): boolean {

  form.markAllAsTouched();

  const errors: string[] = [];

  Object.keys(messages).forEach(controlName => {

    const control = form.get(controlName);

    const element = document.querySelector(
      `[formControlName="${controlName}"]`
    ) as HTMLElement;

    if (control?.invalid) {

      errors.push(messages[controlName]);

      element?.classList.add('validation-error');

    } else {

      element?.classList.remove('validation-error');
    }
  });

  if (errors.length > 0) {

    this.toastr.warning(
      errors.join('<br>'),
      'Validation Error',
      {
        enableHtml: true,
        timeOut: 5000,
        closeButton: true
      }
    );

    return true;
  }

  return false;
}

 downloadComplaint(row: any): void {

    // if (!row?.id) {

    //   this.toastr.warning(
    //     'File not found'
    //   );

    //   return;
    // }

    // const url =
    //   `${environment.complaintDocumentUrl}${row.id}`;

    // window.open(
    //   url,
    //   '_blank'
    // );
  }





    
  // COMMON DATATABLE PAYLOAD
  

 
// COMMON DATATABLE PAYLOAD


// buildDataTablePayload(
// table: any, customPayload: Partial<any> = {}, p0: boolean  
// ): any {

//   return {

//     draw: 1,

//     start:
//       (
//         table.currentPage() - 1
//       ) *
//       table.pageSize(),

//     length:
//       table.pageSize(),

//     schemeId: 1,

//     kyNatureId: 2,

//     assemblyId: 5,

//     // procedureNo: 1,

//     finalDscData: 0,

//     allDataForPrint: false,

//     summaryNo: 0,

//     workStatus: 1,

//     DivisionId: 0,

//     DistrictId: 0,

//     userId: 0,

//     tableType: 'KY',

//     search: {

//       value:
//         table.searchText(),

//       regex: false
//     },

//     order: [
//       {
//         column: 0,

//         dir:
//           table.sortDirection()
//       }
//     ],

//     columns: [
//       {
//         data:
//           table.sortColumn(),

//         name: '',

//         searchable: true,

//         orderable: true,

//         search: {
//           value: '',
//           regex: false
//         }
//       }
//     ],

//     // override defaults
//     ...customPayload
//   };
// }


buildDataTablePayload(
  table: any,
  customPayload: Partial<any> = {},
  allDataForPrint: boolean = false
): any {

  return {

    draw: 1,

    start: (table.currentPage() - 1) * table.pageSize(),

    length: table.pageSize(),

    schemeId: 1,

    kyNatureId: 2,

    assemblyId: 5,

    finalDscData: 0,

    allDataForPrint,

    summaryNo: 0,

    workStatus: 1,

    DivisionId: 0,

    DistrictId: 0,

    userId: 0,

    tableType: 'KY',

    search: {
      value: table.searchText(),
      regex: false
    },

    order: [
      {
        column: 0,
        dir: table.sortDirection()
      }
    ],

    columns: [
      {
        data: table.sortColumn(),
        name: '',
        searchable: true,
        orderable: true,
        search: {
          value: '',
          regex: false
        }
      }
    ],

    ...customPayload
  };
}

  // DSC METHODS

  getDscSerialNumberOfUser(): Observable<any> {

    return this.http.get<any>(
      `${this.apiUrl}/apiCommon/getDscSerialNumberOfUser`
    );

  }

  saveOrUpdateDSC(model: any): Observable<any> {

    return this.http.post<any>(
      `${this.apiUrl}/apiCommon/saveOrUpdateDSC`,
      model
    );

  }

}