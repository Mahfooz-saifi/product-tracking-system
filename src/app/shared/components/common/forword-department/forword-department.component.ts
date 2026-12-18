import {
  Component,
  inject,
  Input,
  OnInit
} from '@angular/core';

import { CommonModule }
from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';

import { filter, finalize, switchMap }from 'rxjs';

import { CommonReusableTableComponent } from '../common-reusable-table/common-reusable-table.component';
import { TableColumn } from '../common-reusable-table/reusable-table-columnTable';
import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';
import { DscService } from '../../dsc/services/dsc.service';

@Component({

  selector:
    'app-forword-department',

  standalone: true,

  templateUrl:
    './forword-department.component.html',

  styleUrl:
    './forword-department.component.css',

  imports: [

    CommonReusableTableComponent,

    ReactiveFormsModule,

    CommonModule
  ]
})

export class ForwordDepartmentComponent extends AdminTableBaseComponent implements OnInit {


  // reuse for reforword dept
@Input() procedureNo = 1;

@Input() summaryNo = 1;

@Input() pageTitle = 'Forward Complaint To Department';


private dscService = inject(DscService)
    override loadDataTable(): void {
    this.loadComplaintReport();
  }
  
  // FORM
  

  forwardForm!: FormGroup;

    // INIT
  

  ngOnInit(): void {

    this.forwardForm =
      this.fb.group({

        department: [null]
      });

    this.loadDepartments();

    this.loadComplaintReport();
  }

  
  // DATA
  

  departments: any[] = [];

  recentComplaints: any[] = [];



  
  // TABLE CONFIG
  

columns: TableColumn[] = [

  {
    key: 'complaintId',
    title: 'Complaint ID'
  },

  {
    key: 'fullName',
    title: 'Citizen Name'
  },

  // {
  //   key: 'departmentName',
  //   title: 'Department Name'
  // },

{
  key: 'allAIResponse',
  title: 'AI Complaints Analysis',
  type: 'aiResponse',
  width: '500px'
}
,
  {
    key: 'complainRegisterDate',
    title: 'Created Date'
  },

  // {
  //   key: 'action',
  //   title: 'Action',
  //   type: 'template'
  // }

];

  
  // UI STATES
  
  loading = false;

  

  // LOAD DEPARTMENTS
  

  loadDepartments(): void {

    const payload = {

      procedureNo: 1,

      FilterNo: 1
    };

     this.apiCommonService.getWithGet(payload,{action:'getFilterForAllRole'}).subscribe({

    

        next: (res: any) => {

          this.departments =

            res?.data ||

            res ||

            [];
        },

        error: () => {

          this.toastr.error(
            'Failed to load departments'
          );
        }
      });
  }

   loadComplaintReport(): void {

  this.table.loading.set(true);

  const payload =
    this.apiCommonService.buildDataTablePayload(
      this.table,
      {
        spName: 'd_getComplaintDetailAtAllRole',
        // procedureNo: 1,
        // summaryNo: 1
// dynamic for refoword complaint
        procedureNo: this.procedureNo,
        summaryNo: this.summaryNo
      }
    );

  this.apiCommonService
    .getWithPost(
      payload,
      { action: 'getComplaintReport' }
    )
    .pipe(
      finalize(() => {

        this.table.loading.set(false);

      })
    )
    .subscribe({

      next: (response: any) => {

        console.log(
          'API Response:',
          response
        );

        const data =
          response?.data ||
          response?.result ||
          response?.aaData ||
          [];

        this.table.tableData.set(
          Array.isArray(data)
            ? data
            : []
        );

        this.table.totalRecords.set(
          response?.recordsTotal ??
          response?.recordsFiltered ??
          data.length
        );
      },

      error: (error: any) => {

        console.error(
          'API Error:',
          error
        );

        this.table.tableData.set([]);

        this.table.totalRecords.set(0);

        this.toastr.error(
          'Failed to load data'
        );
      }
    });
}
  
  // FORWARD
  
forwardComplaints(): void {

  const departmentId =
    this.forwardForm.get('department')?.value;

  if (!departmentId) {

    this.toastr.warning(
      'Please select department'
    );

    return;
  }

  if (!this.table.selectedRows().length) {

    this.toastr.warning(
      'Please select complaints'
    );

    return;
  }

  const payload = {

    ProcedureNo: 1,

    DepartmentId: Number(
      departmentId
    ),

    ComplaintIds:
      this.table.selectedRows()
        .map(row => ({
          ComplaintId:
            row.complaintId ??
            row.kmNO
        }))
  };

  console.log(
    'Forward Payload:',
    payload
  );

  this.table.loading.set(true);

  this.adminService
    .postDataWithoutFileUsingFromBodyData(
      payload,
      {
        action:
          'forwardDMToDepartment'
      }
    )
    .pipe(
      finalize(() => {

        this.table.loading.set(
          false
        );

      })
    )
    // .subscribe({

    //   next: () => {

    //     this.toastr.success(
    //       'Complaints forwarded successfully'
    //     );

    //     this.table.clearSelection();

    //     this.forwardForm.reset();

    //     this.loadComplaintReport();
    //   },

    //   error: (err) => {

    //     console.error(err);

    //     this.toastr.error(
    //       'Forward failed'
    //     );
    //   }
    // });

// .subscribe({

//   next: () => {

//     this.swalService
//       .success(
//         'Success',
//         'Complaints forwarded successfully'
//       )
//       .subscribe(() => {

//         this.table.clearSelection();

//         this.forwardForm.reset();

//         this.loadComplaintReport();

//       });

//   },

//   error: (err) => {

//     console.error(err);

//     this.swalService
//       .error(
//         'Error',
//         'Forward failed'
//       )
//       .subscribe();

//   }

// });

.pipe(

  switchMap(() =>

    this.swalService.confirm(
      'Confirm DSC Attachment',
      'Have you attached the DSC?',
      'Yes',
      'Cancel'
    )

  ),

  filter(result => result.isConfirmed),

  switchMap(() => this.dscService.validateDSC())

)

.subscribe({

//   next: () => {

//     this.swalService
//       .success(
//         'Success',
//         'Complaints have been forwarded to the department successfully.',
//          {
//       confirmButtonText: 'OK'
//     }
//       )
//       .pipe(
//         filter(result => result.isConfirmed)
//       )
//       .subscribe(() => {

//         this.table.clearSelection();

//        // this.forwardForm.reset();
// this.forwardForm.reset({
//   department: null
// });
//         this.loadComplaintReport();

//       });

//   },

// reforword complaint reusable
next: () => {

  const successMessage =
    this.procedureNo === 2
      ? 'Complaints have been re-forwarded to the department successfully.'
      : 'Complaints have been forwarded to the department successfully.';

  this.swalService
    .success(
      'Success',
      successMessage,
      {
        confirmButtonText: 'OK'
      }
    )
    .pipe(
      filter(result => result.isConfirmed)
    )
    .subscribe(() => {

      this.table.clearSelection();

      this.forwardForm.reset({
        department: null
      });

      this.loadComplaintReport();

    });

},
  error: (err) => {

    console.error('DSC Error:', err);

    this.swalService
      .error(
        'Error',
        'Forward failed.'
      )
      .subscribe();

  }

});
  }
  
  // DOWNLOAD
  

  downloadComplaint(
    row: any
  ): void {

  }
}