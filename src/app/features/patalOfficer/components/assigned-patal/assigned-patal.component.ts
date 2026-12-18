import { Component, OnInit } from "@angular/core";
import { dmOperatorTableBaseComponent } from "../../../../core/base/dmOperator-table-base.component";
import { TableColumn } from "../../../../shared/components/common/common-reusable-table/reusable-table-columnTable";
import { finalize } from "rxjs";
import { CommonReusableTableComponent } from "../../../../shared/components/common/common-reusable-table/common-reusable-table.component";
import { CommonModule } from "@angular/common";
import { patalOfficerTableBaseComponent } from "../../../../core/base/patalOfficer-table-base.component";
import * as XLSX from 'xlsx';
import { FormsModule } from "@angular/forms";
@Component({
  selector: 'app-assigned-patal',
  imports: [CommonModule, CommonReusableTableComponent,FormsModule],
  templateUrl: './assigned-patal.component.html',
  styleUrl: './assigned-patal.component.css',
})


export class AssignedPatalComponent extends patalOfficerTableBaseComponent implements OnInit {

  //patalTypeName: any[] = [];
  fileStatusName: any[] = [];

  patalTypeId: number | null = null;
  fileStatusTypeId: number | null = null;
 override loadDataTable(): void {
    this.loadComplaintReport();
  }
  ngOnInit(): void {
  this.loadFileStatusTypes();
    this.loadComplaintReport();
    //this.loadDataTable()
  }

 

  columns: TableColumn[] = [
    {
      key: '',
      title: 'S.No.',
      type: 'serialNo'
    },

    {
      key: 'applicationId',
      title: 'Application Id',
      type: 'badge',
      width: '300px',

      badge: {

        class: 'bg-green-100 text-green-700',

        showNewFn: (row: any) =>
          this.isNewRecord(row.patalRegisterDate)

      }
    },

    {
      key: 'nature',
      title: 'Nature'
    },

    {
      key: 'computerNo',
      title: 'Computer No.'
    },

    {
      key: 'patalName',
      title: 'Patal Name.',
      width: '150px',
    },
    {
      key: 'fileNo',
      title: 'File No.',
      width: '300px'
    },

    {
      key: 'subject',
      title: 'Subject',
      width: '300px'
    },

    {
      key: 'sentBy',
      title: 'Sent By',
      width: '200px'
    },

    {
      key: 'sentOn',
      title: 'Sent On',
      width: '180px'
    },

      {
    key: 'receivedby',
    title: 'Received By',
   // width: '180px'
  },
   {
    key: 'receivedon',
    title: 'Received On',
   // width: '180px'
  },

    {
      key: 'remarks',
      title: 'E-Office Remarks ',
       width: '200px'
    },
    {
      key: 'patalRegisterDate',
      title: 'File Import Date',
        width: '200px'
    },


    {
      key: 'patalFileUploadDate',
      title: 'File Upload Date By Patal',
       width: '200px'
    },

    {
      key: 'patalResolutionRemark',
      title: 'Resolution Remark By Patal',
        width: '200px'
    },

    {
      key: "patalResolutionDocumentPath",
      title: "Upload PDF file By Patal",
      type: "downloadPath",
      width: "160px",
      download: {
        baseUrl: this.complaintDocumentsUrl,
        buttonText: "Download",
      },
    },
    {
      key: "isPatalUploadedDoc",
      title: "Is Forwarded To DM",
      type: "statusIcon",
      width: '200px'
    },
  ];


  // for new badge records in table
  isNewRecord(date: string): boolean {

    if (!date) return false;

    // Expected format: dd/MM/yyyy
    const parts = date.split('/');

    if (parts.length !== 3) return false;

    const recordDate = new Date(
      Number(parts[2]),
      Number(parts[1]) - 1,
      Number(parts[0])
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


  // loadComplaintReport(): void {

  //   this.table.loading.set(true);

  //   const payload =
  //     this.apiCommonService.buildDataTablePayload(
  //       this.table,
  //       {
  //         spName: 'w_getPatalMasterFileCSVDetailsAtAllRole',
  //         procedureNo: 2,
  //         summaryNo: 0,
  //              // patalTypeId: this.patalTypeId || null,
  //     fileStatusTypeId: this.fileStatusTypeId || null,
  //       }
  //     );

  //   this.apiCommonService
  //     .getWithPost(
  //       payload,
  //       { action: 'getPatalReport' }
  //     )
  //     .pipe(
  //       finalize(() => {

  //         this.table.loading.set(false);

  //       })
  //     )
  //     .subscribe({
  //       next: (response: any) => {

  //         console.log(
  //           'API Response:',
  //           response
  //         );

  //         const data =
  //           response?.data ||
  //           response?.result ||
  //           response?.aaData ||
  //           [];

  //         this.table.tableData.set(
  //           Array.isArray(data)
  //             ? data
  //             : []
  //         );

  //         this.table.totalRecords.set(
  //           response?.recordsTotal ??
  //           response?.recordsFiltered ??
  //           data.length
  //         );
  //       },

  //       error: (error: any) => {

  //         console.error(
  //           'API Error:',
  //           error
  //         );

  //         this.table.tableData.set([]);

  //         this.table.totalRecords.set(0);

  //         this.toastr.error(
  //           'Failed to load data'
  //         );
  //       }
  //     });
  // }




  loadComplaintReport(): void {

  this.table.loading.set(true);

  const payload = this.apiCommonService.buildDataTablePayload(
    this.table,
    {
      spName: 'w_getPatalMasterFileCSVDetailsAtAllRole',
      procedureNo: 2,
      summaryNo: 0,

      //patalTypeId: this.patalTypeId || null,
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






  // export to exel
  exportExcel(): void {

    const payload = this.apiCommonService.buildDataTablePayload(

      this.table,

      {
        spName: 'w_getPatalMasterFileCSVDetailsAtAllRole',
        procedureNo: 2,
        summaryNo: 0,
        fileStatusTypeId: this.fileStatusTypeId || null,
      },

      true // allDataForPrint=true
    );

    this.apiCommonService
      .getWithPost(payload, { action: 'getPatalReport' })
      .subscribe({

        next: (response: any) => {

          console.log("response............", response)
          const data =
            response?.data ||
            response?.result ||
            response?.aaData ||
            [];

          this.exportToExcel(data);

        },

        error: () => {

          this.toastr.error('Export failed');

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

      //  this.patalTypeName = [];

        this.toastr.error(
          'Failed to load Patal Types.'
        );

      }

    });
}

    // export to exel end 
}
