import { Injectable } from '@angular/core';
import { from, Observable } from 'rxjs';
import Swal, { SweetAlertIcon, SweetAlertOptions, SweetAlertResult } from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class SwalCommonService {
    /**
   * Generic Swal
   */
  open(
    options: SweetAlertOptions
  ): Observable<SweetAlertResult<any>> {

    return from(
      Swal.fire(options)
    );
  }

  /**
   * Confirmation Dialog
   */
  confirm(
    title: string,
    html: string,
    confirmButtonText = 'Yes',
    cancelButtonText = 'Cancel',
    icon: SweetAlertIcon = 'warning'
  ): Observable<SweetAlertResult<any>> {

    return from(
      Swal.fire({
        title,
        html,
        icon,
        showCancelButton: true,
        confirmButtonText,
        cancelButtonText,
        confirmButtonColor: '#198754',
        cancelButtonColor: '#dc3545'
      })
    );
  }

  /**
   * Success
   */
  success(
    title: string,
    text: string,
     options?: {
    timer?: number;
    confirmButtonText?: string;
  }
  ): Observable<SweetAlertResult<any>> {

    return from(
      Swal.fire({
        icon: 'success',
        title,
        text,
          timer: options?.timer,

      showConfirmButton: !options?.timer,

      confirmButtonText:
        options?.confirmButtonText ?? 'OK'
       // timer: 2000,
      //  showConfirmButton: false,
       // confirmButtonText: 'OK'
      })
    );
  }

  /**
   * Error
   */
  error(
    title: string,
    text: string
  ): Observable<SweetAlertResult<any>> {

    return from(
      Swal.fire({
        icon: 'error',
        title,
        text
      })
    );
  }

  /**
   * Warning
   */
  warning(
    title: string,
    text: string
  ): Observable<SweetAlertResult<any>> {

    return from(
      Swal.fire({
        icon: 'warning',
        title,
        text
      })
    );
  }

  /**
   * Info
   */
  info(
    title: string,
    text: string
  ): Observable<SweetAlertResult<any>> {

    return from(
      Swal.fire({
        icon: 'info',
        title,
        text
      })
    );
  }
}
