import { Component, OnInit } from "@angular/core";
import { patalOfficerTableBaseComponent } from "../../../../core/base/patalOfficer-table-base.component";
import { TableColumn } from "../../../../shared/components/common/common-reusable-table/reusable-table-columnTable";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { finalize } from "rxjs";
import { CommonReusableTableComponent } from "../../../../shared/components/common/common-reusable-table/common-reusable-table.component";
import { CommonModule } from "@angular/common";
import { AdminTableBaseComponent } from "../../../../core/base/admin-table-base.component";

@Component({
  selector: "app-add-patal",
  imports: [CommonReusableTableComponent, ReactiveFormsModule, CommonModule],
  templateUrl: "./add-patal.component.html",
  styleUrl: "./add-patal.component.css",
})
export class AddPatalComponent
  extends AdminTableBaseComponent
  implements OnInit {

  patalForm!: FormGroup;

  isSubmitting = false;

  // ================= TABLE COLUMNS =================

  columns: TableColumn[] = [
    {
      key: '',
      title: 'SNo',
      type: 'serialNo'
    },

   


     {
      key: 'patalName',
      title: 'Patal Name'
    },
     {
      key: 'patalCode',
      title: 'Patal Code'
    },
    {
      key: 'userName',
      title: 'User Name'
    },

    {
      key: 'defaultPassword',
      title: 'Default Password'
    },

    {
      key: 'isPasswordChangeByUser',
      title: 'Change Password Status'
    }
  ];

  // ================= INIT =================

  ngOnInit(): void {

    this.resetTableState();

    this.initializeForm();

    this.loadPatals();
  }

  // ================= FORM =================

  initializeForm(): void {

    this.patalForm = this.fb.group({

      patalName: ['', [Validators.required, Validators.maxLength(200)]],
      patalCode: ['', [Validators.required, Validators.maxLength(50)]]
      

    });

  }

  // ================= ADD PATAL =================

  // onSubmit(): void {

  //   // Form validation
  //   if (this.patalForm.invalid) {

  //     this.patalForm.markAllAsTouched();

  //     return;
  //   }

  //   const patalName =
  //     this.patalForm.get('patalName')?.value?.trim();

  //   // Extra safety
  //   if (!patalName) {

  //     this.patalForm
  //       .get('patalName')
  //       ?.setValue('');

  //     this.patalForm
  //       .get('patalName')
  //       ?.markAsTouched();

  //     return;
  //   }

  //   // ONLY fields which actually exist in form
  //   const payload = {
  //     patalName: patalName
  //   };

  //   console.log('Add Patal Payload:', payload);

  //   this.isSubmitting = true;

  //   this.adminService
  //     .postDataWithoutFileUsingFromBodyData(
  //       payload,
  //       {
  //         action: 'addPatal'
  //       }
  //     )
  //     .pipe(
  //       finalize(() => {
  //         this.isSubmitting = false;
  //       })
  //     )
  //     .subscribe({

  //       next: (res: any) => {

  //         console.log('Add Patal Response:', res);

  //         this.toastr.success(
  //           res?.message || 'Patal Added Successfully'
  //         );

  //         // Reset form
  //         this.patalForm.reset({
  //           patalName: ''
  //         });

  //         // Reload table
  //         this.loadPatals();

  //       },

  //       error: (err: any) => {

  //         console.error(
  //           'Add Patal Error:',
  //           err
  //         );

  //         this.toastr.error(
  //           err?.error?.message ||
  //           err?.message ||
  //           'Error While Adding Patal'
  //         );

  //       }

  //     });

  // }


  onSubmit(): void {

  if (this.patalForm.invalid) {
    this.patalForm.markAllAsTouched();
    return;
  }

  // Automatically gets ALL fields from FormGroup
  const payload = this.patalForm.getRawValue();

  console.log('Add Patal Payload:', payload);

  this.isSubmitting = true;

  this.adminService
    .postDataWithoutFileUsingFromBodyData(
      payload,
      {
        action: 'addPatal'
      }
    )
    .pipe(
      finalize(() => {
        this.isSubmitting = false;
      })
    )
    .subscribe({

      next: (res: any) => {

        console.log('Add Patal Response:', res);

        this.toastr.success(
          res?.message || 'Patal Added Successfully'
        );

        // Reset ALL form fields automatically
        this.patalForm.reset();

        this.loadPatals();
      },

      error: (err: any) => {

        console.error(
          'Add Patal Error:',
          err
        );

        this.toastr.error(
          err?.error?.message ||
          err?.message ||
          'Error While Adding Patal'
        );

      }

    });
}
  // ================= GET PATAL LIST =================

  loadPatals(): void {

    this.table.loading.set(true);

    const payload =
      this.apiCommonService.buildDataTablePayload(
        this.table,
        {
          spName: 'w_getPatalAtAllRole',
          procedureNo: 1,
          summaryNo: 0
        }
      );

    console.log(
      'Patal List Payload:',
      payload
    );

    this.apiCommonService
      .getWithPost(
        payload,
        {
          action: 'getPatalReport'
        }
      )
      .pipe(
        finalize(() => {

          this.table.loading.set(false);

        })
      )
      .subscribe({

        next: (response: any) => {

          console.log(
            'Patal API Response:',
            response
          );

          const data =
            response?.data ??
            response?.result ??
            response?.aaData ??
            [];

          const tableData =
            Array.isArray(data)
              ? data
              : [];

          this.table.tableData.set(
            tableData
          );

          const totalRecords =
            response?.recordsTotal ??
            response?.recordsFiltered ??
            response?.totalRecords ??
            tableData.length;

          this.table.totalRecords.set(
            Number(totalRecords) || 0
          );

        },

        error: (error: any) => {

          console.error(
            'Patal API Error:',
            error
          );

          this.table.tableData.set([]);

          this.table.totalRecords.set(0);

          this.toastr.error(
            error?.error?.message ||
            'Failed to load Patal data'
          );

        }

      });

  }

}