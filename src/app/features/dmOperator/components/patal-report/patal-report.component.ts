


import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import { finalize } from 'rxjs';

import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';

import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';

import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';
import { dmOperatorTableBaseComponent } from '../../../../core/base/dmOperator-table-base.component';

import * as XLSX from 'xlsx';
import { CommonModule } from '@angular/common';

@Component({

  selector: 'app-patal-report',

  standalone: true,

  imports: [
    CommonReusableTableComponent, CommonModule
  ],

  templateUrl:
    './patal-report.component.html',

  styleUrl:
    './patal-report.component.css',
})

export class PatalReportComponent extends  dmOperatorTableBaseComponent implements OnInit {
  
  
  ngOnInit(): void {
  
    this.loadComplaintReport();
  //this.loadDataTable()
  }

     override loadDataTable(): void {
    this.loadComplaintReport();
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

    showNewFn: (row: any) => row.isCreatedToday === 1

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
    width: '150px'
  },
  {
    key: 'fileNo',
    title: 'File No.',
    width: '300px'
  },

  {
    key: 'subject',
    title: 'Subject',
    width: '450px'
  },

  {
    key: 'sentBy',
  title: "Sent By",
      width: '300px'
  },

  {
    key: 'sentOn',
    title: 'Sent On',
   // width: '180px'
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
    title: 'E-Office Remarks',
  width: '200px'
  },
  {
    key: 'patalRegisterDate',
    title: 'File Import Date',
  //  width: '200px'
  },
  // {
  //     key: "patalResolutionDocumentPath",
  //     title: "Uploaded Action",
  //     type: "downloadPath",
  //     width: "160px",
  //     download: {
  //       baseUrl: this.complaintDocumentsUrl,
  //       buttonText: "Download",
  //     },
  //   },
];

  

  
  // LOAD DATA
  

 loadComplaintReport(): void {

  this.table.loading.set(true);

  const payload =
    this.apiCommonService.buildDataTablePayload(
      this.table,
      {
        spName: 'w_getPatalMasterFileCSVDetailsAtAllRole',
        procedureNo: 1,
        summaryNo: 0
      }
    );

  this.apiCommonService
    .getWithPost(
      payload,
      { action: 'getPatalReport' }
    )
    .pipe(
      finalize(() => {

        this.table.loading.set(false);

      })
    )
    .subscribe({
      next: (response: any) => {

        console.log('API Response:???????????????????????????????',response);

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
        procedureNo: 1,
        summaryNo: 0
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

    // export to exel end 
}