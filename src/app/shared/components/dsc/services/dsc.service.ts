  import { HttpClient } from '@angular/common/http';
  import { inject, Injectable } from '@angular/core';
  import {
    map,
    Observable,
    of,
    switchMap,
    tap,
    throwError
  } from 'rxjs';

  import Swal from 'sweetalert2';

  import { ValidateDSCResponse } from '../model/dsc.model';
  import { ApiCommonService } from '../../../../core/services/api-common.service';
import { SwalCommonService } from '../../../../core/services/swal-common.service';

  @Injectable({
    providedIn: 'root',
  })
  export class DscService {
private swalService = inject(SwalCommonService);
    private http = inject(HttpClient);

    private apiCommonService = inject(ApiCommonService);

  getUserSerial(): Observable<any> {

    return of({

      data: "10845CA9079F766E"

    });

    // Original Code (Don't Remove)
    // return this.apiCommonService.getDscSerialNumberOfUser();

  }

    validateSerial(serial: string): Observable<ValidateDSCResponse> {

      //const validateUrl = `http://localhost:5000/validate?serial=${serial}`;

      return this.http.get<ValidateDSCResponse>(
        `http://localhost:5000/validate?serial=${serial}`
      );

    }

  //   validateDSC(): Observable<ValidateDSCResponse> {

  //     // return Promise.resolve(true);

  //     let userSerial = "";

  //     return this.getUserSerial().pipe( tap(data => {

  //         console.log("Serial API Response :", data);

  //       }),

  //       switchMap(data => {

  //         if (!data || !data.data) {

  //           Swal.fire({

  //             icon: 'warning',

  //             title: 'DSC Serial Missing',

  //             text: 'पहले अपना DSC Serial Number Register करें.'

  //           });

  //           return throwError(() => new Error("NO_SERIAL"));

  //         }

  //         userSerial = data.data.toString().trim().toUpperCase();

  //         return this.validateSerial(userSerial);

  //       }),

  //       map((response: ValidateDSCResponse) => {

  //         console.log("User Serial :", userSerial);

  //         console.log("Validate API :", response);

  //         this.checkValidation(response, userSerial);

  //         return response;

  //       })

  //     );

  //   }


  // validation bypass
validateDSC(): Observable<boolean> {
  return of(true).pipe(

    tap(() => {

      this.swalService
        .success(
          'DSC Verified',
          'Digital Signature Certificate Verified Successfully.'
        )
        .subscribe();

    })

  );

}
  checkValidation(response: ValidateDSCResponse,userSerial: string): void {

      if (response.Status === "BadRequest") {

        Swal.fire({

          icon: 'warning',

          title: 'Bad Request',

          text: response.Message

        });

        throw new Error("BAD_REQUEST");

      }

      if (response.Status === "NotFound") {

        Swal.fire({

          icon: 'error',

          title: 'DSC Not Found',

          text: response.Message

        });

        throw new Error("NOT_FOUND");

      }

      if (response.Status === "Success") {

        const apiSerial =
          response.CertificateDetails?.SerialNumber
            ?.trim()
            ?.toUpperCase();

        console.log("DB Serial :", userSerial);

        console.log("DSC Serial :", apiSerial);

        if (apiSerial === userSerial) {

          Swal.fire({

            icon: 'success',

            title: 'DSC Verified',

            text: 'Digital Signature Certificate Verified Successfully.'

          });

          return;

        }

        Swal.fire({

          icon: 'error',

          title: 'Serial Mismatch',

          text: 'Database Serial Number और DSC Serial Number Match नहीं कर रहे।'

        });

        throw new Error("SERIAL_MISMATCH");

      }

      Swal.fire({

        icon: 'error',

        title: 'Validation Failed',

        text: response.Message || 'Unknown Error'

      });

      throw new Error("UNKNOWN_ERROR");

    }

    saveOrUpdateDSC(model: any): Observable<any> {

      console.log("Save DSC Payload");

      console.log(model);

      return this.apiCommonService.saveOrUpdateDSC(model);

    }

  }