import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class ErrorhandlerService {

  handle(error: any): void {

    let title = 'Error';
    let message = 'Something went wrong.';

    //=========================================
    // HTTP Errors
    //=========================================

    if (error instanceof HttpErrorResponse) {

      switch (error.status) {

        case 0:
          title = 'Connection Error';
          message =
            'Unable to connect to server. Please check your internet connection.';
          break;

        case 400:
          title = 'Bad Request';
          break;

        case 401:
          title = 'Unauthorized';
          break;

        case 403:
          title = 'Access Denied';
          break;

        case 404:
          title = 'Not Found';
          break;

        case 405:
          title = 'Method Not Allowed';
          break;

        case 408:
          title = 'Request Timeout';
          break;

        case 409:
          title = 'Conflict';
          break;

        case 415:
          title = 'Unsupported Media Type';
          break;

        case 422:
          title = 'Validation Error';
          break;

        case 429:
          title = 'Too Many Requests';
          break;

        case 500:
          title = 'Internal Server Error';
          break;

        case 501:
          title = 'Not Implemented';
          break;

        case 502:
          title = 'Bad Gateway';
          break;

        case 503:
          title = 'Service Unavailable';
          break;

        case 504:
          title = 'Gateway Timeout';
          break;

        default:
          title = `Error ${error.status}`;
          break;

      }

      //=========================================
      // ASP.NET Core Validation Errors
      //=========================================

      if (error.error?.errors) {

        message = Object.values(error.error.errors)
          .flat()
          .join('\n');

      }

      //=========================================
      // Backend Returned Array
      //=========================================

      else if (Array.isArray(error.error)) {

        message = error.error.join('\n');

      }

      //=========================================
      // Backend Returned Plain Text
      //=========================================

      else if (typeof error.error === 'string') {

        message = error.error;

      }

      //=========================================
      // Normal JSON Response
      //=========================================

      else {

        message =
          error.error?.message ||
          error.error?.msg ||
          error.error?.title ||
          error.statusText ||
          error.message ||
          'Something went wrong';

      }

    }

    //=========================================
    // JavaScript Error
    //=========================================

    else if (error instanceof Error) {

      title = 'Application Error';
      message = error.message;

    }

    //=========================================
    // String Error
    //=========================================

    else if (typeof error === 'string') {

      message = error;

    }

    //=========================================
    // Unknown Error
    //=========================================

    else {

      message = JSON.stringify(error);

    }

    message = message.replace(/\r\n/g, '\n');

    Swal.fire({
      icon: 'error',
      title,
      text: message,
      confirmButtonText: 'OK',
      allowOutsideClick: false,
      allowEscapeKey: true,
      heightAuto: false
    });

    console.error(error);

  }

}