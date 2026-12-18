import { Component, OnInit, ViewChild } from '@angular/core';
import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';
import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';
import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { CommonModule } from '@angular/common';
import { filter, finalize, switchMap, tap } from 'rxjs';



@Component({
  selector: 'app-revert-file',
  imports: [CommonReusableTableComponent, CommonModule],
  templateUrl: './revert-file.component.html',
  styleUrl: './revert-file.component.css',
})

export class RevertFileComponent extends AdminTableBaseComponent implements OnInit {

  @ViewChild('commonTable')
  commonTable!: CommonReusableTableComponent;
  ngOnInit(): void {
    // this.loadComplaintReport();
    this.loadDataTable()
  }
  //showCheckbox = "true"
  override loadDataTable(): void {
    this.loadComplaintReport();
  }
  columns: TableColumn[] = [

    {
      key: '',
      title: '',
      type: 'checkbox',
      width: '60px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',

      checkbox: {

        disabledFn: (row: any) =>
          row.isPatalUploadedDoc != 1
        // ||
        //   !!row.patalResolutionDocumentPath

      }

      // checkbox: {
      //   disabledFn: (row: any) =>
      //     !row.patalResolutionDocumentPath
      // }

    },
    {
      key: "",
      title: "S.No.",
      type: "serialNo",
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },


    //     {
    //   key: 'action',
    //   title: 'Action',
    //   type: 'viewDetails',
    //   viewDetails: {
    //     route: '/patalOfficer/patalWiseDocUpload',
    //     queryKey: 'data',
    //     rowKey: 'applicationId'
    //   },  
    //   width: '120px'
    // },


    // {
    //   key: "applicationId",
    //   title: "Application Id",
    //   width: '270px',
    //   type: "badge",

    //   badge: {
    //     class: "bg-green-100 text-green-700",

    //     showNewFn: (row: any) => this.isNewRecord(row.patalRegisterDate),
    //   },
    // },

    {
      key: 'applicationId',
      title: 'Application Id',
      type: 'badge',
      width: '300px',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',

      badge: {

        class: 'bg-green-100 text-green-700',

        showNewFn: (row: any) =>
          this.isNewRecord(row.patalRegisterDate)

      }
    },

    {
      key: "nature",
      title: "Nature",
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },

    {
      key: "computerNo",
      title: "Computer No.",
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },

    {
      key: "patalName",
      title: "Patal Name.",
      width: '200px',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },
    {
      key: "fileNo",
      title: "File No.",
      width: '250px',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },

    {
      key: "subject",
      title: "Subject",
      width: '450px',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },

    {
      key: "sentBy",
      title: "Sent By",
      width: '300px',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },

    {
      key: "sentOn",
      title: "Sent On",
      width: '180px',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },

    {
      key: 'receivedby',
      title: 'Received By',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },
    {
      key: 'receivedon',
      title: 'Received On',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },

    {
      key: 'remarks',
      title: 'E-Office Remarks',
      width: '200px',
      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',
    },
    {
      key: "patalRegisterDate",
      title: "File Import Date",
      //  width: '200px'
    },
    {
      key: 'remarks',
      title: 'Resolution Remarks By Patal',
      width: '200px'
    },

    {
      key: "isPatalUploadedDoc",
      title: "Patal Forwarded",
      type: "statusIcon",
    },

    {
      key: "patalResolutionDocumentPath",
      title: "Uploaded PDF File By Patal",
      type: "downloadPath",
      width: "160px",
      download: {
        baseUrl: this.complaintDocumentsUrl,
        buttonText: "Download",
      },
    },

    //  {
    //   key: 'applicationId',
    //   title: 'Delete',
    //   type: 'delete',
    //   width: '120px',
    //   download: {
    //     buttonText: 'Delete',
    //     buttonClass: 'bg-red-600 hover:bg-red-700 text-white rounded-md px-4 py-2'
    //   }
    // }
  ];

  // for new badge records in table
  isNewRecord(date: string): boolean {
    if (!date) return false;

    // Expected format: dd/MM/yyyy
    const parts = date.split("/");

    if (parts.length !== 3) return false;

    const recordDate = new Date(
      Number(parts[2]),
      Number(parts[1]) - 1,
      Number(parts[0]),
    );

    recordDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    return (
      recordDate.getTime() === today.getTime() ||
      recordDate.getTime() === yesterday.getTime()
    );
  }

  // LOAD DATA

  loadComplaintReport(): void {
    this.table.loading.set(true);

    const payload = this.apiCommonService.buildDataTablePayload(this.table, {
      spName: "w_getPatalMasterFileCSVDetailsAtAllRole",
      procedureNo: 3,
      summaryNo: 0,
    });

    this.apiCommonService
      .getWithPost(payload, { action: "getPatalReport" })
      .pipe(
        finalize(() => {
          this.table.loading.set(false);
        }),
      )
      .subscribe({
        next: (response: any) => {
          console.log("API Response?????????????:", response);

          const data =
            response?.data || response?.result || response?.aaData || [];

          this.table.tableData.set(Array.isArray(data) ? data : []);

          this.table.totalRecords.set(
            response?.recordsTotal ?? response?.recordsFiltered ?? data.length,
          );
        },

        error: (error: any) => {
          console.error("API Error:", error);

          this.table.tableData.set([]);

          this.table.totalRecords.set(0);

          this.toastr.error("Failed to load data");
        },
      });
  }

  // DOWNLOAD

  downloadComplaint(row: any): void {
    this.apiCommonService.downloadComplaint(row);
  }



  // delete record 


  // deleteRecords(rows: any[]): void {

  //   if (!rows || rows.length === 0) {

  //     this.toastr.warning('Please select at least one record.');

  //     return;
  //   }

  //   const payload = {

  //     applicationIds: rows.map(row => ({
  //       applicationId: row.applicationId
  //     }))

  //   };

  //   console.log('Delete Payload:======?????', payload);

  //   this.swalService
  //     .confirm(
  //       'Are you sure?',
  //       'You want to delete the selected record(s)?',
  //       'Yes, Delete',
  //       'Cancel'
  //     )
  //     .pipe(

  //       filter(result => result.isConfirmed),

  //       tap(() => this.table.loading.set(true)),

  //       switchMap(() =>
  //         this.adminService.postDataWithoutFileUsingFromBodyData(
  //           payload,
  //           {
  //             action: 'deletePatalByDM' // <-- apna action name
  //           }
  //         )
  //       ),

  //       finalize(() => {
  //         this.table.loading.set(false);
  //       })

  //     )
  //     .subscribe({

  //       next: () => {

  //         this.swalService
  //           .success(
  //             'Deleted',
  //             'Selected record(s) deleted successfully.',
  //             {
  //               confirmButtonText: 'OK'
  //             }
  //           )
  //           .pipe(
  //             filter(result => result.isConfirmed)
  //           )
  //           .subscribe(() => {

  //             window.location.reload();


  //           });

  //       },

  //       error: (err) => {

  //         console.error(err);

  //         this.swalService
  //           .error(
  //             'Error',
  //             'Delete failed.'
  //           )
  //           .subscribe();

  //       }

  //     });

  // }

  //revertResolutionFileRecords(rows: any[]): void {

  //   deleteRecords(rows: any[]): void {

  //   if (!rows || rows.length === 0) {
  //     this.toastr.warning('Please select at least one record.');
  //     return;
  //   }

  //   const payload = {
  //     applicationIds: rows.map(row => ({
  //       applicationId: row.applicationId
  //     }))
  //   };

  //   console.log('Revert Resolution Payload:', payload);

  //   this.swalService
  //     .confirm(
  //       'Are you sure?',
  //       'You want to revert the resolution file for the selected record(s)?',
  //       'Yes, Revert',
  //       'Cancel'
  //     )
  //     .pipe(

  //       filter(result => result.isConfirmed),

  //       tap(() => this.table.loading.set(true)),

  //       switchMap(() =>
  //         this.adminService.postDataWithoutFileUsingFromBodyData(
  //           payload,
  //           {
  //             action: 'revertResolutionFileRecords'
  //           }
  //         )
  //       ),

  //       finalize(() => {
  //         this.table.loading.set(false);
  //       })

  //     )
  //     .subscribe({

  //       next: () => {

  //         this.swalService
  //           .success(
  //             'Reverted',
  //             'Selected resolution file(s) reverted successfully.',
  //             {
  //               confirmButtonText: 'OK'
  //             }
  //           )
  //           .pipe(
  //             filter(result => result.isConfirmed)
  //           )
  //           .subscribe(() => {

  //             window.location.reload();

  //           });

  //       },

  //       error: (err) => {

  //         console.error('Revert Resolution Error:', err);

  //         this.swalService
  //           .error(
  //             'Error',
  //             'Failed to revert the selected resolution file(s).'
  //           )
  //           .subscribe();

  //       }

  //     });
  // }





  // revert resulation file

  override selectedRows: any[] = [];

  onSelectionChange(rows: any[]): void {
    this.selectedRows = rows;
  }

  revertSelected(): void {

    if (this.selectedRows.length === 0) {
      this.toastr.warning('Please select at least one record.');
      return;
    }

    this.revertResolutionFileRecords(this.selectedRows);
  }

  revertResolutionFileRecords(rows: any[]): void {

    if (!rows || rows.length === 0) {
      this.toastr.warning('Please select at least one record.');
      return;
    }

    const payload = {
      applicationIds: rows.map(row => ({
        applicationId: row.applicationId
      }))
    };

    console.log('Revert Resolution Payload:', payload);

    this.swalService
      .confirm(
        'Are you sure?',
        'You want to revert the resolution file for the selected record(s)?',
        'Yes, Revert',
        'Cancel'
      )
      .pipe(

        filter(result => result.isConfirmed),

        tap(() => this.table.loading.set(true)),

        switchMap(() =>
          this.adminService.postDataWithoutFileUsingFromBodyData(
            payload,
            {
              action: 'revertResolutionFileRecords'
            }
          )
        ),

        finalize(() => {
          this.table.loading.set(false);
        })

      )
      .subscribe({

        next: () => {

          this.swalService
            .success(
              'Reverted',
              'Selected resolution file(s) reverted successfully.',
              {
                confirmButtonText: 'OK'
              }
            )
            .pipe(
              filter(result => result.isConfirmed)
            )
            .subscribe(() => {

              // Clear parent selection
              this.selectedRows = [];

              // Clear reusable table selection
              this.commonTable.clearSelectedRows();

              // Reload table if required
               this.loadDataTable();

            });

        },

        error: (err) => {

          console.error('Revert Resolution Error:', err);

          this.swalService
            .error(
              'Error',
              'Failed to revert the selected resolution file(s).'
            )
            .subscribe();

        }

      });
  }
}