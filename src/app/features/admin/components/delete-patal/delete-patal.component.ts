import { Component, OnInit, ViewChild } from '@angular/core';
import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';
import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { CommonModule } from '@angular/common';
import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';
import { filter, finalize, switchMap, tap } from 'rxjs';
import { CommonModalComponent } from '../../../../shared/components/common/common-modal/common-modal.component';

@Component({
  selector: 'app-delete-patal',
  imports: [CommonModule, CommonReusableTableComponent, CommonModalComponent],
  templateUrl: './delete-patal.component.html',
  styleUrl: './delete-patal.component.css',
})


export class DeletePatalComponent extends AdminTableBaseComponent implements OnInit {
  // MODAL VARIABLES

  showDocumentModal = false;

  selectedRow: any = null;

  resolutionFileLog: any[] = [];

  resolutionLogLoading = false;

  @ViewChild('commonTable')
  commonTable!: CommonReusableTableComponent;
  ngOnInit(): void {
    //this.loadComplaintReport();
    this.loadDataTable()
  }


  showCheckbox = "true"
  override loadDataTable(): void {
    this.loadComplaintReport();
  }
  columns: TableColumn[] = [

    // ==========================================
    // MULTI SELECT CHECKBOX
    // ==========================================

    {
      key: '',
      title: '',
      type: 'checkbox',
      width: '60px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',

      checkbox: {

        disabledFn: (row: any) =>
          row.isPatalUploadedDoc == 1
        // ||
        //   !!row.patalResolutionDocumentPath

      }

      // checkbox: {
      //   disabledFn: (row: any) =>
      //     !row.patalResolutionDocumentPath
      // }

    },


    // ==========================================
    // S.NO.
    // ==========================================

    {
      key: '',
      title: 'S.No.',
      type: 'serialNo',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // APPLICATION ID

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


    // NATURE

    {
      key: 'nature',
      title: 'Nature',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // COMPUTER NO.
    // ==========================================

    {
      key: 'computerNo',
      title: 'Computer No.',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // PATAL NAME
    // ==========================================

    {
      key: 'patalName',
      title: 'Patal Name.',
      width: '200px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // FILE NO.
    // ==========================================

    {
      key: 'fileNo',
      title: 'File No.',
      width: '250px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // SUBJECT
    // ==========================================

    {
      key: 'subject',
      title: 'Subject',
      width: '450px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // SENT BY
    // ==========================================

    {
      key: 'sentBy',
      title: 'Sent By',
      width: '300px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // SENT ON
    // ==========================================

    {
      key: 'sentOn',
      title: 'Sent On',
      width: '180px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // RECEIVED BY
    // ==========================================

    {
      key: 'receivedby',
      title: 'Received By',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // RECEIVED ON
    // ==========================================

    {
      key: 'receivedon',
      title: 'Received On',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // E-OFFICE REMARKS
    // ==========================================

    {
      key: 'remarks',
      title: 'E-Office Remarks',
      width: '200px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },


    // ==========================================
    // FILE IMPORT DATE
    // ==========================================

    {
      key: 'patalRegisterDate',
      title: 'File Import Date'
    },


    // ==========================================
    // RESOLUTION REMARKS
    // ==========================================

    {
      key: 'patalResolutionRemark',
      title: 'Resolution Remarks By Patal',
      width: '200px'
    },


    // ==========================================
    // UPLOADED PDF
    // ==========================================

    {
      key: 'patalResolutionDocumentPath',
      title: 'Uploaded PDF File By Patal',
      type: 'downloadPath',
      width: '160px',

      download: {

        baseUrl: this.complaintDocumentsUrl,

        buttonText: 'Download'

      }

    },


    // ==========================================
    // PATAL FORWARDED STATUS
    // ==========================================

    {
      key: 'isPatalUploadedDoc',
      title: 'Patal Forwarded',
      type: 'statusIcon'
    },


    // ==========================================
    // VIEW HISTORY
    // ==========================================

    {
      key: 'patalResolutionDocumentPath',
      title: 'Action',
      type: 'viewDetails',
      width: '200px',

      viewDetails: {

        modal: true,

        rowKey: 'applicationId',

        buttonText: 'View History',

        disabledFn: (row: any) =>
          row.isHistoryExist != 1

      }

    }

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

  override selectedRows: any[] = [];

  onSelectionChange(rows: any[]): void {
    this.selectedRows = rows;
  }

  deleteSelected(): void {
    if (this.selectedRows.length === 0) {
      this.toastr.warning('Please select at least one record.');
      return;
    }

    this.deleteRecords(this.selectedRows);
  }

  deleteRecords(rows: any[]): void {

    if (!rows || rows.length === 0) {
      this.toastr.warning('Please select at least one record.');
      return;
    }

    const payload = {
      applicationIds: rows.map(row => ({
        applicationId: row.applicationId
      }))
    };

    console.log('Delete Payload:', payload);

    this.swalService
      .confirm(
        'Are you sure?',
        'You want to delete the selected record(s)?',
        'Yes, Delete',
        'Cancel'
      )
      .pipe(
        filter(result => result.isConfirmed),

        tap(() => this.table.loading.set(true)),

        switchMap(() =>
          this.adminService.postDataWithoutFileUsingFromBodyData(
            payload,
            {
              action: 'deletePatalFileByDM'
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
              'Deleted',
              'Selected record(s) deleted successfully.',
              {
                confirmButtonText: 'OK'
              }
            )
            .pipe(
              filter(result => result.isConfirmed)
            )
            .subscribe(() => {

              this.selectedRows = [];

              this.commonTable.clearSelectedRows();

              // Yahan table reload karna ho to
              this.loadDataTable();

            });
        },

        error: (err) => {

          console.error(err);

          this.swalService
            .error(
              'Error',
              'Delete failed.'
            )
            .subscribe();

        }

      });
  }





  //for modal column

  resolutionLogColumns: TableColumn[] = [
    {
      key: 'applicationId',
      title: 'Application Id',
      type: 'badge',
      width: '250px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',

      badge: {
        class: 'bg-green-100 text-green-700'
      }
    },

    {
      key: 'patalResolutionRemark',
      title: 'Resolution Remarks By Patal',
      type: 'text',
      width: '350px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50'
    },

    {
      key: 'patalResolutionDocumentPath',
      title: 'Uploaded PDF File By Patal',
      type: 'downloadPath',
      width: '180px',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',

      download: {
        baseUrl: this.complaintDocumentsUrl,
        buttonText: 'Download'
      }
    }
  ];


  // ACTION CLICK

  onViewDetailsClick(event: {
    row: any;
    column: TableColumn;
  }): void {

    console.log(
      '========== ACTION CLICK =========='
    );

    console.log(
      'Event:',
      event
    );

    const row = event?.row;

    if (!row) {

      console.error(
        'Row not found'
      );

      return;
    }

    console.log(
      'Action Clicked Row:',
      row
    );

    this.getPatalResolutionFileLog(row);
  }


  // ==========================================
  // API CALL
  // ==========================================

  getPatalResolutionFileLog(row: any): void {

    const applicationId =
      row?.applicationId;

    console.log(
      'Application ID:',
      applicationId
    );

    if (
      applicationId === null ||
      applicationId === undefined ||
      applicationId === ''
    ) {

      this.toastr.error(
        'Application ID not found'
      );

      return;
    }


    this.table.loading.set(true);


    const payload =
      this.apiCommonService.buildDataTablePayload(
        this.table,
        {
          spName: 'w_getPatalResolutionlogAtAllRole',
          procedureNo: 1,
          summaryNo: 0,

          ApplicationId: applicationId
        }
      );


    console.log(
      'Patal Resolution File Log Payload:',
      payload
    );


    this.apiCommonService
      .getWithPost(
        payload,
        {
          action: 'getPatalResoltionFileLog'
        }
      )
      .pipe(
        finalize(() => {

          this.table.loading.set(false);

        })
      )
      .subscribe({

        next: (response: any) => {

          console.log('Patal Resolution File Log Response:???????????????????', response);


          const data =
            response?.data ??
            response?.result ??
            response?.aaData ??
            response?.msg ??
            [];


          console.log(
            'Patal Resolution File Log Data:',
            data
          );


          // Selected row
          this.selectedRow = row;


          // API data
          this.resolutionFileLog =
            Array.isArray(data)
              ? data
              : [];


          // Open modal
          this.showDocumentModal = true;

        },


        error: (error: any) => {

          console.error(
            'Patal Resolution File Log Error:',
            error
          );

          this.resolutionFileLog = [];

          this.toastr.error(
            error?.error?.message ??
            'Failed to load Patal Resolution File Log'
          );

        }

      });
  }


  // ==========================================
  // CLOSE MODAL
  // ==========================================

  closeDocumentModal(): void {

    this.showDocumentModal = false;

    this.selectedRow = null;

    this.resolutionFileLog = [];
  }
}
