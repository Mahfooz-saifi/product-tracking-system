import { Component, OnInit } from "@angular/core";
import { CommonReusableTableComponent } from "../../../../shared/components/common/common-reusable-table/common-reusable-table.component";
import { TableColumn } from "../../../../shared/components/common/common-reusable-table/reusable-table-columnTable";
import { patalOfficerTableBaseComponent } from "../../../../core/base/patalOfficer-table-base.component";
import { finalize } from "rxjs";

@Component({
  selector: "app-upadate-patal-resolution-file",
  imports: [CommonReusableTableComponent],
  templateUrl: "./upadate-patal-resolution-file.component.html",
  styleUrl: "./upadate-patal-resolution-file.component.css",
})
export class UpadatePatalResolutionFileComponent
  extends patalOfficerTableBaseComponent
  implements OnInit
{
  ngOnInit(): void {
    this.loadComplaintReport();
    //this.loadDataTable()
  }

       override loadDataTable(): void {
    this.loadComplaintReport();
  }

  columns: TableColumn[] = [
    {
      key: "",
      title: "S.No.",
      type: "serialNo",
    },

    {
  key: 'action',
  title: 'Action',
  type: 'viewDetails',
  viewDetails: {
    route: '/patalOfficer/patalWiseDocUpload',
    queryKey: 'data',
    rowKey: 'applicationId'
  },  
  width: '120px'
},

  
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

      badge: {

        class: 'bg-green-100 text-green-700',

        showNewFn: (row: any) =>
          this.isNewRecord(row.patalRegisterDate)

      }
    },

      {
      key: "nature",
      title: "Nature",
    },

    {
      key: "computerNo",
      title: "Computer No.",
    },

    {
      key: "patalName",
      title: "Patal Name.",
       width: '200px',
    },
    {
      key: "fileNo",
      title: "File No.",
       width: '250px',
    },

    {
      key: "subject",
      title: "Subject",
      width: '450px'
    },

    {
      key: "sentBy",
      title: "Sent By",
      width: '300px'
    },

    {
      key: "sentOn",
      title: "Sent On",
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
    title: 'E-Office Remarks',
  width: '200px'
  },

    
    {
      key: "patalRegisterDate",
      title: "File Import Date",
      //  width: '200px'
    },
      {
      key: 'patalFileUploadDate',
      title: 'File Upload Date By Patal',
       width: '200px'
    },
    {
      key: "isPatalUploadedDoc",
      title: "Patal Forwarded",
      type: "statusIcon",
    },

 {
      key: "patalResolutionDocumentPath",
      title: "Uploaded PDF File",
      type: "downloadPath",
      width: "160px",
      download: {
        baseUrl: this.complaintDocumentsUrl,
        buttonText: "Download",
      },
    },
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
      procedureNo: 2,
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
}
