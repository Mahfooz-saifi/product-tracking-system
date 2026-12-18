import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { DscService } from '../../services/dsc.service';
import { ValidateDSCResponse } from '../../model/dsc.model';

@Component({
  selector: 'app-register-dsc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './register-dsc.component.html',
  styleUrl: './register-dsc.component.css',
})
export class RegisterDscComponent {

  private dscService = inject(DscService);

  // Loading
  isLoading = signal(false);

  // Validation Status
  isValid = signal(false);

  // DSC Details
  dscDetails = signal<ValidateDSCResponse | null>(null);

  // ==========================
  // GET DSC DETAILS
  // ==========================

//   validateDSC(): void {

//     this.isLoading.set(true);

//     this.isValid.set(false);

//     this.dscDetails.set(null);

//     this.dscService
//       .validateDSC()
//       .subscribe({

//         next: (res) => {

//           this.isLoading.set(false);

//           this.dscDetails.set(res);

//           if (res.Status === 'Success') {

//             this.isValid.set(true);

//           }
//           else {

//             this.isValid.set(false);

//           }

//         },

//         error: (err) => {

//           this.isLoading.set(false);

//           this.isValid.set(false);

//           console.error(err);

//         }

//       });

//   }


// bypass validation

validateDSC(): void {

  this.isLoading.set(true);
  this.isValid.set(false);
  this.dscDetails.set(null);

  this.dscService.validateDSC().subscribe({

    next: (isSuccess: boolean) => {

      this.isLoading.set(false);

      if (isSuccess) {
        this.isValid.set(true);

        // Dummy data if needed
        this.dscDetails.set({
          Status: 'Success',
          Message: 'Digital Signature Certificate Verified Successfully.'
        } as any);
      }

    },

    error: (err) => {

      this.isLoading.set(false);
      this.isValid.set(false);

      console.error(err);

    }

  });

}
  // ==========================
  // SAVE DSC
  // ==========================

  submitDSC(): void {

    if (!this.dscDetails()) {

      return;

    }

    console.log(this.dscDetails());

    // ===========================
    // Existing Code (Don't Remove)
    // ===========================

    // this.dscService
    // .saveOrUpdateDSC(this.dscDetails())
    // .subscribe({
    //
    //   next: (res) => {
    //
    //   },
    //
    //   error: (err) => {
    //
    //   }
    //
    // });

    // ===========================
    // Working Code
    // ===========================

    const model = {

      subject:
        this.dscDetails()?.CertificateDetails?.Subject,

      issuer:
        this.dscDetails()?.CertificateDetails?.Issuer,

      validFrom:
        this.dscDetails()?.CertificateDetails?.ValidFrom,

      validTo:
        this.dscDetails()?.CertificateDetails?.ValidTo,

      thumbPrint:
        this.dscDetails()?.CertificateDetails?.Thumbprint,

      serialNumber:
        this.dscDetails()?.CertificateDetails?.SerialNumber

    };

    this.dscService
      .saveOrUpdateDSC(model)
      .subscribe({

        next: (res) => {

          console.log("Save Success");

          console.log(res);

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}