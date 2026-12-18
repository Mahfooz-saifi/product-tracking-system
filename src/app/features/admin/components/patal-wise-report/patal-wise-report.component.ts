import { Component, OnInit, ViewChild } from '@angular/core';
import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';
import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';
import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { CommonModule } from '@angular/common';
import { filter, finalize, switchMap, tap } from 'rxjs';
import { CommonModalComponent } from '../../../../shared/components/common/common-modal/common-modal.component';
import { FormsModule } from '@angular/forms';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-patal-wise-report',
  imports: [CommonReusableTableComponent, CommonModule, CommonModalComponent,FormsModule],
  templateUrl: './patal-wise-report.component.html',
  styleUrl: './patal-wise-report.component.css',
})

export class PatalWiseReportComponent extends AdminTableBaseComponent implements OnInit {
  // MODAL VARIABLES


  patalTypeName: any[] = [];
  fileStatusName: any[] = [];

  patalTypeId: number | null = null;
  fileStatusTypeId: number | null = null;


   // patalTypeName: any[] = [];

  showDocumentModal = false;

  selectedRow: any = null;

  resolutionFileLog: any[] = [];

  resolutionLogLoading = false;

  @ViewChild('commonTable')
  commonTable!: CommonReusableTableComponent;
  ngOnInit(): void {
    //this.loadComplaintReport();
     this.loadPatalTypes();
     this.loadFileStatusTypes();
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

    // {
    //   key: '',
    //   title: '',
    //   type: 'checkbox',
    //   width: '60px',

    //   headerClass: 'bg-green-100 text-green-700',
    //   cellClass: 'bg-green-50',

    //   checkbox: {

    //     disabledFn: (row: any) =>
    //       row.isPatalUploadedDoc == 1
    //     // ||
    //     //   !!row.patalResolutionDocumentPath

    //   }

    //   // checkbox: {
    //   //   disabledFn: (row: any) =>
    //   //     !row.patalResolutionDocumentPath
    //   // }

    // },


    // ==========================================
    // S.NO.
    // ==========================================

    {
      key: '',
      title: 'S.No.',
      type: 'serialNo',

      headerClass: 'bg-green-100 text-green-700',
      cellClass: 'bg-green-50',


     rowClassFn: (row: any) =>
    row.isFileReverted == 1
      ? 'bg-red-100 hover:bg-red-200'
      : ''
      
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




    // =========================================================
  // LOAD PATAL TYPES
  // =========================================================



loadPatalTypes(): void {

  const payload = {
    procedureNo: 1,
    FilterNo: 1
  };

  this.apiCommonService
    .getWithGet(
      payload,
      {
        action: 'getFilterForAllRole'
      }
    )
    .subscribe({

      next: (res: any) => {

        console.log('Patal Types:', res);

        this.patalTypeName = res?.data || [];
       

      },

      error: () => {

        this.patalTypeName = [];

        this.toastr.error(
          'Failed to load Patal Types.'
        );

      }

    });
}



loadFileStatusTypes(): void {

  const payload = {
    procedureNo: 1,
    FilterNo: 2
  };

  this.apiCommonService
    .getWithGet(
      payload,
      {
        action: 'getFilterForAllRole'
      }
    )
    .subscribe({

      next: (res: any) => {

        console.log('Patal Types:', res);

        
        this.fileStatusName = res?.data || [];
        

      },

      error: () => {

        this.patalTypeName = [];

        this.toastr.error(
          'Failed to load Patal Types.'
        );

      }

    });
}
  // LOAD DATA

  // loadComplaintReport(): void {
  //   this.table.loading.set(true);

  //   const payload = this.apiCommonService.buildDataTablePayload(this.table, {
  //     spName: "w_getPatalMasterFileCSVDetailsAtAllRole",
  //     procedureNo: 3,
  //     summaryNo: 0,
  //   });

  //   this.apiCommonService
  //     .getWithPost(payload, { action: "getPatalReport" })
  //     .pipe(
  //       finalize(() => {
  //         this.table.loading.set(false);
  //       }),
  //     )
  //     .subscribe({
  //       next: (response: any) => {
  //         console.log("API Response?????????????:", response);

  //         const data =
  //           response?.data || response?.result || response?.aaData || [];

  //         this.table.tableData.set(Array.isArray(data) ? data : []);

  //         this.table.totalRecords.set(
  //           response?.recordsTotal ?? response?.recordsFiltered ?? data.length,
  //         );
  //       },

  //       error: (error: any) => {
  //         console.error("API Error:", error);

  //         this.table.tableData.set([]);

  //         this.table.totalRecords.set(0);

  //         this.toastr.error("Failed to load data");
  //       },
  //     });
  // }

  // LOAD DATA
loadComplaintReport(): void {

  this.table.loading.set(true);

  const payload = this.apiCommonService.buildDataTablePayload(
    this.table,
    {
      spName: 'w_getPatalMasterFileCSVDetailsAtAllRole',
      procedureNo: 3,
      summaryNo: 0,

      patalTypeId: this.patalTypeId || null,
      fileStatusTypeId: this.fileStatusTypeId || null,

    }
  );

  console.log('Patal Report Payload:', payload);

  this.apiCommonService
    .getWithPost(payload, {
      action: 'getPatalReportWithFilter'
    })
    .pipe(
      finalize(() => {
        this.table.loading.set(false);
      })
    )
    .subscribe({
      next: (response: any) => {

        const data =
          response?.data ||
          response?.result ||
          response?.aaData ||
          [];

        this.table.tableData.set(
          Array.isArray(data) ? data : []
        );

        this.table.totalRecords.set(
          response?.recordsTotal ??
          response?.recordsFiltered ??
          data.length
        );
      },

      error: (error: any) => {

        console.error('API Error:', error);

        this.table.tableData.set([]);
        this.table.totalRecords.set(0);

        this.toastr.error('Failed to load data');
      }
    });
}

  // DOWNLOAD

  downloadComplaint(row: any): void {
    this.apiCommonService.downloadComplaint(row);
  }




  // override selectedRows: any[] = [];

  // onSelectionChange(rows: any[]): void {
  //   this.selectedRows = rows;
  // }

  // deleteSelected(): void {
  //   if (this.selectedRows.length === 0) {
  //     this.toastr.warning('Please select at least one record.');
  //     return;
  //   }

  //   this.deleteRecords(this.selectedRows);
  // }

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

  //   console.log('Delete Payload:', payload);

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
  //             action: 'deletePatalFileByDM'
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

  //             this.selectedRows = [];

  //             this.commonTable.clearSelectedRows();

  //             // Yahan table reload karna ho to
  //             this.loadDataTable();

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



    // export to exel
   // =========================================================
// EXPORT TO EXCEL
// FILTERED DATA EXPORT
// =========================================================

exportExcel(): void {

  this.table.loading.set(true);

  const payload = this.apiCommonService.buildDataTablePayload(
    this.table,
    {
      spName: 'w_getPatalMasterFileCSVDetailsAtAllRole',
      procedureNo: 3,
      summaryNo: 0,

      // ==========================================
      // SAME FILTERS AS TABLE
      // ==========================================

      patalTypeId: this.patalTypeId || null,
      fileStatusTypeId: this.fileStatusTypeId || null
    },

    // ==========================================
    // GET ALL FILTERED DATA FOR EXCEL
    // ==========================================

    true
  );

  console.log('Excel Export Payload:', payload);

  this.apiCommonService
    .getWithPost(
      payload,
      {
        action: 'getPatalReportWithFilter'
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
          'Excel Export Response:',
          response
        );

        const data =
          response?.data ??
          response?.result ??
          response?.aaData ??
          [];

        if (!Array.isArray(data) || data.length === 0) {

          this.toastr.warning(
            'No data found for the selected filters.'
          );

          return;
        }

        this.exportToExcel(data);
      },

      error: (error: any) => {

        console.error(
          'Excel Export Error:',
          error
        );

        this.toastr.error(
          'Export failed'
        );
      }
    });
}
  
  // helper method for print all data for excel
    exportToExcel(data: any[]): void {
  
      // Validate Data
      if (!Array.isArray(data) || data.length === 0) {
  
        this.toastr.warning('No data found to export.');
  
        return;
  
      }
  
      // Ignore unwanted columns
      // (Only export useful columns)
      const exportColumns = this.columns.filter(col =>
        ![
          'downloadPath',
          'template',
          'image',
          'delete',
          'viewDetails'
        ].includes(col.type ?? '')
      );
  
      // Excel Header
      // Used for:
      // 1. Header Row
      // 2. Merge Calculation
      // 3. Auto Column Width
      const headers = [
  
        'S.No.',
  
        ...exportColumns.map(col => col.title)
  
      ];
  
      // Convert API Data
      // into Excel Rows
      const rows = data.map((row, index) => [
  
        index + 1,
  
        ...exportColumns.map(col => {
  
          let value = row[col.key];
  
          // Replace null/undefined
          if (value == null) {
  
            return '';
  
          }
  
          // Remove HTML Tags
          return typeof value === 'string'
            ? value.replace(/<[^>]*>/g, '').trim()
            : value;
  
        })
  
      ]);
  
      // Create Excel Data
      // Title
      // Total Records
      // Blank Row
      // Header
      // Data
      const worksheet = XLSX.utils.aoa_to_sheet([
  
        // Report Title + Total Records
        [
          `Assigned Patal Report (Total Records : ${data.length})`
        ],
  
        [],
  
        headers,
  
        ...rows
  
      ]);
  
      // Merge Report Title
      worksheet['!merges'] = [
  
        {
  
          s: { r: 0, c: 0 },
  
          e: { r: 0, c: headers.length - 1 }
  
        }
  
      ];
  
      // Auto Column Width
      worksheet['!cols'] = headers.map((header, colIndex) => ({
  
        wch: Math.max(
  
          String(header).length + 5,
  
          ...rows.map(row =>
            String(row[colIndex] ?? '').length + 2
          )
  
        )
  
      }));
  
      // Create Workbook
      const workbook = XLSX.utils.book_new();
  
      XLSX.utils.book_append_sheet(
  
        workbook,
  
        worksheet,
  
        'Assigned Patal'
  
      );
  
      // Download Excel
      XLSX.writeFile(
  
        workbook,
  
        `AssignedPatalReport_${new Date().toISOString().slice(0, 10)}.xlsx`
  
      );
  
    }
  
      // export to exel end 
}