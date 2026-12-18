

// import { Component, OnInit, } from '@angular/core';

// import { CommonModule, NgClass } from '@angular/common';

// import {
//   NgApexchartsModule,
//   ApexAxisChartSeries,
//   ApexChart,
//   ApexXAxis,
//   ApexYAxis,
//   ApexStroke,
//   ApexFill,
//   ApexTooltip,
//   ApexMarkers,
//   ApexPlotOptions,
//   ChartComponent,
//   ApexLegend,
//   ApexNonAxisChartSeries,
// } from 'ng-apexcharts';
// import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
// import { dmOperatorTableBaseComponent } from '../../../../core/base/dmOperator-table-base.component';
// import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';
// import { finalize } from 'rxjs';
// import { patalOfficerTableBaseComponent } from '../../../../core/base/patalOfficer-table-base.component';

// // CUSTOM CHART TYPE



// export type ChartOptions = {
//   series?: ApexAxisChartSeries | ApexNonAxisChartSeries;
//   chart?: ApexChart;
//   xaxis?: ApexXAxis;
//   yaxis?: ApexYAxis;
//   stroke?: ApexStroke;
//   fill?: ApexFill;
//   tooltip?: ApexTooltip;
//   markers?: ApexMarkers;
//   plotOptions?: ApexPlotOptions;
//   labels?: string[];
//   colors?: string[];
// };

// @Component({
//   standalone: true,

//   selector: 'app-dashboard',

//   imports: [NgClass, NgApexchartsModule, CommonReusableTableComponent, ChartComponent, CommonModule],


//   templateUrl: './dashboard.component.html',
//   styleUrl: './dashboard.component.css',
// })

// export class DashboardComponent extends patalOfficerTableBaseComponent implements OnInit {
//   deskPercentage: any = [];

//   // TOP KPI CARDS
//   ngOnInit(): void {
//      this.loadDashboard()

//   }

//   dashboardCards = [

//     {
//       title: 'Total Files',
//       value: '850',
//       change: '35 Today',
//       color: 'blue',
//       icon: 'folder'
//     },

//     {
//       title: 'In Progress',
//       value: '68',
//       change: '8%',
//       color: 'amber',
//       icon: 'pending'
//     },

//     {
//       title: 'Closed',
//       value: '748',
//       change: '42 Today',
//       color: 'green',
//       icon: 'check'
//     },

//     {
//       title: 'Delayed (>7 Days)',
//       value: '34',
//       change: '4%',
//       color: 'red',
//       icon: 'clock'
//     },

//     {
//       title: "Today's Import",
//       value: '125',
//       change: '03:00 PM',
//       color: 'purple',
//       icon: 'download'
//     },

//     {
//       title: 'Red Flag Files',
//       value: '8',
//       change: 'Needs Attention',
//       color: 'red',
//       icon: 'flag'
//     }

//   ];


//   // APPLICATION STATUS DONUT CHART

//   applicationStatusChart = {

//     series: [91.8, 65.5, 91.3, 96.7],

//     chart: {
//       type: 'donut' as const,
//       height: 240,
//       toolbar: {
//         show: false
//       }
//     },

//     labels: [
//       'RA PATAL',
//       'LRC PATAL',
//       'CRA PATAL',
//       'LBC PATAL'
//     ],

//     colors: [
//       '#1D73E8',
//       '#F57C00',
//       '#43A047',
//       '#673AB7'
//     ],

//     stroke: {
//       width: 2,
//       colors: ['#ffffff']
//     },

//     dataLabels: {
//       enabled: false
//     },

//     plotOptions: {
//       pie: {
//         donut: {
//           size: '68%',
//           labels: {

//             show: true,

//             name: {
//               show: true,
//               offsetY: -18,
//               color: '#64748B',
//               fontSize: '13px'
//             },

//             value: {
//               show: true,
//               offsetY: 6,
//               fontSize: '34px',
//               fontWeight: '700',
//               color: '#0F172A',
//               formatter: () => '86.2%'
//             },

//             total: {
//               show: true,
//               label: 'Overall',
//               color: '#64748B',
//               fontSize: '13px',
//               formatter: () => '↑ 3.4%'
//             }

//           }
//         }
//       }
//     },

//     legend: <ApexLegend>{
//       show: true,
//       position: 'right',
//       horizontalAlign: 'center',
//       fontSize: '12px',

//       itemMargin: {
//         vertical: 10
//       },

//       markers: {
//         width: 10,
//         height: 10,
//         radius: 10
//       },

//       formatter(seriesName, opts) {
//         return `${seriesName}      ${opts.w.globals.series[opts.seriesIndex]}%`;
//       }
//     }

//   };


//   chartOptions: any = {

//     series: [
//       {
//         name: 'Total Files',
//         data: [245, 180, 115, 310]
//       }
//     ],

//     chart: {
//       type: 'bar',
//       height: 250,
//       toolbar: {
//         show: false
//       }
//     },

//     colors: [
//       '#2563EB',
//       '#F57C00',
//       '#43A047',
//       '#673AB7'
//     ],

//     plotOptions: {
//       bar: {
//         horizontal: false,
//         distributed: true,
//         columnWidth: '42%',
//         borderRadius: 6,
//         dataLabels: {
//           position: 'top'
//         }
//       }
//     },

//     dataLabels: {
//       enabled: true,
//       offsetY: -20,
//       style: {
//         fontSize: '12px',
//         fontWeight: '600',
//         colors: ['#111827']
//       }
//     },

//     xaxis: {
//       categories: [
//         'RA PATAL',
//         'LRC PATAL',
//         'CRA PATAL',
//         'LBC PATAL'
//       ],

//       axisBorder: {
//         show: false
//       },

//       axisTicks: {
//         show: false
//       },

//       labels: {
//         style: {
//           fontSize: '11px',
//           colors: '#475569'
//         }
//       }
//     },

//     yaxis: {
//       min: 0,
//       max: 400,
//       tickAmount: 4,

//       title: {
//         text: 'No. of Files'
//       },

//       labels: {
//         style: {
//           colors: '#64748B'
//         }
//       }
//     },

//     grid: {
//       borderColor: '#E5E7EB',
//       strokeDashArray: 0
//     },

//     tooltip: {
//       y: {
//         formatter: (val: number) => `${val} Files`
//       }
//     }

//   };


//   deskWiseData = [
//     {
//       desk: 'RA PATAL',
//       totalFiles: 245
//     },
//     {
//       desk: 'LRC PATAL',
//       totalFiles: 180
//     },
//     {
//       desk: 'CRA PATAL',
//       totalFiles: 115
//     },
//     {
//       desk: 'LBC PATAL',
//       totalFiles: 310
//     }
//   ];




//   activities = [
//     {
//       title: 'File Assigned',
//       description: 'DM202600125 assigned to RA Patal',
//       time: '10 Min Ago',
//       color: 'blue'
//     },
//     {
//       title: 'File Verified',
//       description: 'LRC completed verification',
//       time: '25 Min Ago',
//       color: 'green'
//     },
//     {
//       title: 'File Closed',
//       description: 'Mutation Order Issued',
//       time: '1 Hour Ago',
//       color: 'emerald'
//     },
//     {
//       title: 'New Import',
//       description: '125 files imported from CRU',
//       time: '2 Hours Ago',
//       color: 'purple'
//     },
//     {
//       title: 'Red Flag',
//       description: '8 files crossed SLA',
//       time: 'Today',
//       color: 'red'
//     }
//   ];


//   recentFilesColumns: TableColumn[] = [

//     {
//       key: 'fileNo',
//       title: 'File No'
//     },

//     {
//       key: 'subject',
//       title: 'Subject'
//     },

//     {
//       key: 'desk',
//       title: 'Desk'
//     },
//     {
//       key: 'desk',
//       title: 'Received Date',
//     },


//     {
//       key: 'status',
//       title: 'Status',
//       type: 'badge',
//       badge: {
//         class: 'bg-green-100 text-green-700'
//       }
//     },

//     {
//       key: 'days',
//       title: 'Pending Days',
//       type: 'badge',
//       badge: {
//         class: 'bg-blue-100 text-blue-700'
//       }
//     }

//   ];

//   recentFilesTable = [
//     {
//       fileNo: 'DM202600125',
//       subject: 'Land Mutation',
//       desk: 'RA PATAL',
//       status: 'Pending',
//       days: 1
//     },
//     {
//       fileNo: 'DM202600124',
//       subject: 'Revenue Appeal',
//       desk: 'LRC PATAL',
//       status: 'In Progress',
//       days: 2
//     }
//   ];


//   DelayedFilesTable = [
//     {
//       fileNo: 'DM202600097',
//       desk: 'RA PATAL',
//       days: 12,
//       officer: 'Rajesh'
//     },
//     {
//       fileNo: 'DM202600086',
//       desk: 'CRA PATAL',
//       days: 10,
//       officer: 'Raj Kumar'
//     },

//     {
//       fileNo: 'DM202600086',
//       desk: 'CRA PATAL',
//       days: 10,
//       officer: 'Rajesh Kumar'
//     }
//   ];


//   redFlagFiles = [
//     {
//       fileNo: 'DM202600097',
//       subject: 'Revenue Appeal',
//       days: 12
//     },
//     {
//       fileNo: 'DM202600086',
//       subject: 'Land Dispute',
//       days: 10
//     }
//   ];

//   DelayedFilesColumns: TableColumn[] = [

//     {
//       key: 'fileNo',
//       title: 'File No'
//     },

//     {
//       key: 'desk',
//       title: 'Desk'
//     },

//     {
//       key: 'days',
//       title: 'Pending Days',
//       type: 'badge',
//       badge: {
//         class: 'bg-red-100 text-red-700'
//       }
//     },
//     {
//       key: 'officer',
//       title: 'Officer',

//     }

//   ];




//   redFlagColumns: TableColumn[] = [

//     {
//       key: 'fileNo',
//       title: 'File No'
//     },

//     {
//       key: 'subject',
//       title: 'Subject'
//     },

//     {
//       key: 'days',
//       title: 'Days',
//       type: 'badge',
//       badge: {
//         class: 'bg-red-600 text-white'
//       }
//     }

//   ];
//   get total(): number {
//     return (this.chartOptions.series?.[0]?.data as number[] ?? [])
//       .reduce((sum, value) => sum + value, 0);
//   }


//   // using api

//   loadDashboard(): void {

//     this.table.loading.set(true);

//     const payload = this.apiCommonService.buildDataTablePayload(
//       this.table,
//       {
//         spName: 'w_DashboardForAllRole',
//         procedureNo: 1,
//         summaryNo: 0
//       }
//     );

//     this.apiCommonService
//       .getWithPost(payload, {
//         action: 'dashboard'
//       })
//       .pipe(
//         finalize(() => {

//           this.table.loading.set(false);

//         })
//       )
//       .subscribe({

//         next: (response: any) => {



//           console.log('response????????????????!!!!!!!!!!!!!??????', response)
//           const result = response.msg;

//           this.bindDashboardCards(result.table);
//           this.bindApplicationStatus(result.table1);
//           this.bindDeskWiseChart(result.table2);
//           this.bindDeskPercentage(result.table2);
//           this.bindRecentActivity(result.table3);
//           this.bindRecentFiles(result.table4);
//           this.bindDelayedFiles(result.table5);
//           this.bindRedFlagFiles(result.table6);

//          // this.bindBottomMetrics(result?.table7);

//         },

//         error: () => {

//           this.toastr.error('Failed to load dashboard');

//         }

//       });

//   }


//   private bindApplicationStatus(data: any[]) {

//     if (!data?.length) return;

//     this.applicationStatusChart.series =
//       data.map(x => Number(x.percentage));

//     this.applicationStatusChart.labels =
//       data.map(x => x.desk);
//   }





//   // private bindRecentApplications(data:any[]):void{

//   //    this.recentApplicationsTable=data??[];

//   // }


//   // private bindNotifications(data:any[]):void{

//   //    this.notifications=data??[];

//   // }

//   // private bindCertificateSummary(data:any[]):void{

//   //  if(!data?.length) return;

//   //  this.certificateSummary=data[0];

//   // }

//   // private bindBottomMetrics(data: any[]): void {

//   //   if (!data?.length) return;

//   //   const x = data[0];

//   //   this.bottomMetrics = [

//   //     {

//   //       title: 'Total Active Users',

//   //       value: x.totalUsers,

//   //       subTitle: 'Online Today',

//   //       subValue: x.onlineUsers,

//   //       color: 'bg-blue-600',

//   //       icon: 'users'

//   //     },

//   //     {

//   //       title: 'Total Tehsils',

//   //       value: x.totalTehsil,

//   //       subTitle: `RI : ${x.totalRi} | Lekhpal : ${x.totalLekhpal}`,

//   //       subValue: '',

//   //       color: 'bg-green-600',

//   //       icon: 'map'

//   //     },

//   //     {

//   //       title: 'Total Lekhpals',

//   //       value: x.totalLekhpal,

//   //       subTitle: 'Active',

//   //       subValue: x.activeLekhpal,

//   //       color: 'bg-orange-500',

//   //       icon: 'user'

//   //     },

//   //     {

//   //       title: 'Issued Certificates',

//   //       value: x.totalCertificates,

//   //       subTitle: 'Year',

//   //       subValue: x.finYear,

//   //       color: 'bg-violet-600',

//   //       icon: 'document'

//   //     },

//   //     {

//   //       title: 'Average Disposal Time',

//   //       value: x.avgDays,

//   //       subTitle: 'Last 6 Months',

//   //       subValue: '',

//   //       color: 'bg-cyan-600',

//   //       icon: 'clock'

//   //     }

//   //   ];

//   // }



//   private bindDashboardCards(data: any[]) {
//     if (!data?.length) return;

//     const x = data[0];

//     this.dashboardCards = [
//       {
//         title: 'Total Files',
//         value: x.totalFiles,
//         change: `${x.todayFiles} Today`,
//         color: 'blue',
//         icon: 'folder'
//       },
//       {
//         title: 'In Progress',
//         value: x.inProgress,
//         change: `${x.inProgressPercent}%`,
//         color: 'amber',
//         icon: 'pending'
//       },
//       {
//         title: 'Closed',
//         value: x.closed,
//         change: `${x.closedToday} Today`,
//         color: 'green',
//         icon: 'check'
//       },
//       {
//         title: 'Delayed (>7 Days)',
//         value: x.delayed,
//         change: `${x.delayedPercent}%`,
//         color: 'red',
//         icon: 'clock'
//       },
//       {
//         title: "Today's Import",
//         value: x.todayImport,
//         change: x.importTime,
//         color: 'purple',
//         icon: 'download'
//       },
//       {
//         title: 'Red Flag Files',
//         value: x.redFlag,
//         change: 'Needs Attention',
//         color: 'red',
//         icon: 'flag'
//       }
//     ];
//   }

//   private bindRecentFiles(data: any[]) {
//     this.recentFilesTable = data ?? [];
//   }

//   private bindRecentActivity(data: any[]) {
//     this.activities = data ?? [];
//   }

//   private bindDelayedFiles(data: any[]) {
//     this.DelayedFilesTable = data ?? [];
//   }

//   private bindRedFlagFiles(data: any[]) {
//     this.redFlagFiles = data ?? [];
//   }

//   private bindDeskWiseChart(data: any[]) {

//     if (!data?.length) return;

//     this.chartOptions = {
//       ...this.chartOptions,

//       series: [{
//         name: 'Total Files',
//         data: data.map(x => Number(x.totalFiles))
//       }],

//       xaxis: {
//         ...this.chartOptions.xaxis,
//         categories: data.map(x => x.desk)
//       }
//     };
//   }

//   private bindDeskPercentage(data: any[]) {

//     const total = data.reduce((s, x) => s + Number(x.totalFiles), 0);

//     this.deskPercentage = data.map(x => ({

//       desk: x.desk,

//       percentage: total ? ((x.totalFiles * 100) / total).toFixed(1) : 0

//     }));

//   }


//   // private bindMonthlyTrend(data: any[]): void {

//   //   if (!data?.length) return;

//   //   this.monthlyTrendChart = {

//   //     ...this.monthlyTrendChart,

//   //     series: [
//   //       {
//   //         name: 'Applications',
//   //         data: data.map(x => x.applications)
//   //       }
//   //     ],

//   //     xaxis: {
//   //       ...this.monthlyTrendChart.xaxis,
//   //       categories: data.map(x => x.month)
//   //     }

//   //   };

//   // }
// }







import { Component, OnInit, } from '@angular/core';

import { CommonModule, NgClass } from '@angular/common';

import {
  NgApexchartsModule,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexYAxis,
  ApexStroke,
  ApexFill,
  ApexTooltip,
  ApexMarkers,
  ApexPlotOptions,
  ChartComponent,
  ApexLegend,
  ApexNonAxisChartSeries,
} from 'ng-apexcharts';
import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';
import { finalize } from 'rxjs';
import { CommonModalComponent } from '../../../../shared/components/common/common-modal/common-modal.component';
//import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';
import { patalOfficerTableBaseComponent } from '../../../../core/base/patalOfficer-table-base.component';

// CUSTOM CHART TYPE


export type ChartOptions = {
  series?: ApexAxisChartSeries | ApexNonAxisChartSeries;
  chart?: ApexChart;
  xaxis?: ApexXAxis;
  yaxis?: ApexYAxis;
  stroke?: ApexStroke;
  fill?: ApexFill;
  tooltip?: ApexTooltip;
  markers?: ApexMarkers;
  plotOptions?: ApexPlotOptions;
  labels?: string[];
  colors?: string[];
};

@Component({
  standalone: true,

  selector: 'app-dashboard',

  imports: [NgClass, NgApexchartsModule, CommonReusableTableComponent, ChartComponent, CommonModule,CommonModalComponent],


  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})

export class DashboardComponent extends patalOfficerTableBaseComponent implements OnInit {
    commonTable!: CommonReusableTableComponent;
  deskPercentage: any = [];
fileStatusTypeIdArray: any =[
0, //Total Records
2, //Pending
1, //Closed
4, //delayed
6 ,//today imported File
5  //red flag,
]
   //patalTypeId: number | null = null;
  fileStatusTypeId: number | null = null;



  // TOP KPI CARDS
  ngOnInit(): void {
    this.loadDashboard()

  }


  override loadDataTable(): void {
    this.loadDashboardCardReport();
  }

  deskWiseData: any[] = [];
  activities: any[] = [];
  //recentFilesColumns: TableColumn[] = [];
  recentFilesTable: any[] = [];
  DelayedFilesTable: any[] = [];
  redFlagFiles: any[] = [];
  dashboardCards: any[] = [];










  // DASHBOARD CARD MODAL DATA


//dashboardCardData: any = {};

showDocumentModal = false;

selectedCard: any = null;

selectedCardTitle = '';

// modalColumns: any[] = [];

// modalData: any[] = [];

// modalLoading = false;









 columns: TableColumn[] = [

   {
        key: '',
        title: 'S.No.',
        type: 'serialNo',
           rowClassFn: (row: any) =>
    row.isFileReverted == 1
      ? 'bg-red-100 hover:bg-red-200'
      : ''
      
      },
      {
        key: 'applicationId',
        title: 'Application Id'
      },
      {
        key: 'computerNo',
        title: 'Computer No'
      },
      {
        key: 'fileNo',
        title: 'File No'
      },
      {
        key: 'desk',
        title: 'Desk'
      },
       {
        key: 'pendingDays',
        title: 'Pending Days',
        type: 'badge',
        badge: {
          class: 'bg-red-100 text-red-700'
        }
      },

      {
        key: 'fileImportedDate',
        title: 'File Imported Date'
      }

  ];

// DASHBOARD CARD CLICK
onDashboardCardClick(
  card: any,
  cardIndex: number
): void {

  if (!card) {
    return;
  }

  // Get actual FileStatusTypeId from array
  const statusId =
    this.fileStatusTypeIdArray[cardIndex];

  if (statusId === undefined) {

    this.toastr.error(
      'Invalid dashboard card.'
    );

    return;
  }

  // Store actual status ID
  this.fileStatusTypeId = statusId;

  console.log(
    'Card Index:',
    cardIndex
  );

  console.log(
    'File Status Type ID:',
    statusId
  );

  // Selected card
  this.selectedCard = card;

  // Modal title
  this.selectedCardTitle = card.title;

  // Open modal
  this.showDocumentModal = true;

  // Reset table page to first page
  this.table.currentPage.set(1);

  // Load same report table
  this.loadDashboardCardReport();

}

// onDashboardCardClick(fileStatusTypeId: number): void {

//   this.fileStatusTypeId = fileStatusTypeId;

//   const config = this.dashboardCardConfig[fileStatusTypeId];


//   console.log(config,'configconfigconfig',fileStatusTypeId,'fileStatusTypeIdfileStatusTypeIdfileStatusTypeId')

//   // if (!config) {
//   //   this.toastr.error(
//   //     `Configuration not found for status ${fileStatusTypeId}`
//   //   );
//   //   return;
//   // }

//   // Dynamic columns
//   this.modalColumns = config.columns ?? [];

//   // Clear previous data
//   this.modalData = [];

//   // Open modal
//   this.showDocumentModal = true;

//   // Dynamic API parameters
  
// }
loadDashboardCardReport(): void {

  this.table.loading.set(true);

  const payload =
    this.apiCommonService.buildDataTablePayload(
      this.table,
      {
        spName: 'w_getPatalMasterFileCSVDetailsAtAllRole',

        procedureNo: 2,

        summaryNo: 1,

        // patalTypeId:
        //   this.patalTypeId || null,

        fileStatusTypeId:
          this.fileStatusTypeId || 0
      }
    );

  console.log(
    'Dashboard Card Payload:',
    payload
  );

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
          'Dashboard Card Response:',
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
          'Dashboard Card Error:',
          error
        );

        this.table.tableData.set([]);

        this.table.totalRecords.set(0);

        this.toastr.error(
          error?.error?.message ||
          'Failed to load dashboard records.'
        );

      }

    });
}

// CLOSE DASHBOARD CARD MODAL


closeDocumentModal(): void {




  this.showDocumentModal = false;

  this.selectedCard = null;
  this.selectedCardTitle = '';

  this.resetTableState();

}







applicationStatusChart: any = {

  series: [] as number[],

  chart: {

    type: 'donut',

    height: 350,

    width: '100%',

    toolbar: {
      show: false
    },

    redrawOnParentResize: true,

    redrawOnWindowResize: true

  },

  labels: [] as string[],

  // Colors are assigned dynamically
  colors: [] as string[],

  stroke: {

    width: 2,

    colors: ['#ffffff']

  },

  dataLabels: {

    enabled: false

  },

  plotOptions: {

    pie: {

      donut: {

        size: '68%',

        labels: {

          show: true,

          // ==================================================
          // CENTER NAME
          // ==================================================

          name: {

            show: true,

            offsetY: -18,

            color: '#64748B',

            fontSize: '13px'

          },

          // ==================================================
          // CENTER OVERALL %
          // ==================================================

          value: {

            show: true,

            offsetY: 6,

            fontSize: '34px',

            fontWeight: '700',

            color: '#0F172A',

            formatter: () => '0%'

          },

          // ==================================================
          // CENTER CLOSED / TOTAL
          // ==================================================

          total: {

            show: true,

            label: 'Overall',

            color: '#64748B',

            fontSize: '13px',

            formatter: () => '0/0'

          }

        }

      }

    }

  },

  // ==========================================================
  // DYNAMIC LEGEND
  //
  // bottom = legend can automatically wrap into multiple rows
  // ==========================================================

  legend: <ApexLegend>{

    show: true,

    position: 'bottom',

    horizontalAlign: 'center',

    fontSize: '12px',

    itemMargin: {

      horizontal: 12,

      vertical: 8

    },

    markers: {

      width: 10,

      height: 10,

      radius: 10

    },

    formatter(seriesName, opts) {

      const value =
        opts.w.globals.series[
          opts.seriesIndex
        ] ?? 0;

      return `${seriesName} ${Number(value).toFixed(2)}%`;

    }

  },

  // ==========================================================
  // TOOLTIP
  // ==========================================================

  tooltip: {

    y: {

      formatter: (
        value: number,
        opts: any
      ) => {

        return `${Number(value).toFixed(2)}%`;

      }

    }

  }

};

  chartOptions: any = {

    series: [
      {
        name: 'Total Files',
        data: []
      }
    ],

    chart: {
      type: 'bar',
      height: 250,
      toolbar: {
        show: false
      }
    },

    colors: [
      '#2563EB',
      '#F57C00',
      '#43A047',
      '#673AB7'
    ],

    plotOptions: {
      bar: {
        horizontal: false,
        distributed: true,
        columnWidth: '30%',
        borderRadius: 6,
        dataLabels: {
          position: 'top'
        }
      }
    },

    dataLabels: {
      enabled: true,
      offsetY: -20,
      style: {
        fontSize: '12px',
        fontWeight: '600',
        colors: ['#111827']
      }
    },

    xaxis: {
      categories: [],

      axisBorder: {
        show: false
      },

      axisTicks: {
        show: false
      },

      labels: {
        style: {
          fontSize: '11px',
          colors: '#475569'
        }
      }
    },

    yaxis: {
      min: 0,
      max: 400,
      tickAmount: 4,

      title: {
        text: 'No. of Files'
      },

      labels: {
        style: {
          colors: '#64748B'
        }
      }
    },

    grid: {
      borderColor: '#E5E7EB',
      strokeDashArray: 0
    },

    tooltip: {
      y: {
        formatter: (val: number) => `${val} Files`
      }
    }

  };




  DelayedFilesColumns: TableColumn[] = [
    
    {
      key: '',
      title: 'S.No.',
      type: 'serialNo',

     // headerClass: 'bg-green-100 text-green-700',
      //cellClass: 'bg-green-50'
    },

   


     {
      key: 'applicationId',
      title: 'Application Id'
    },
 {
      key: 'computerNo',
      title: 'Computer No'
    },

    {
      key: 'fileNo',
      title: 'File No'
    },

    
    {
      key: 'desk',
      title: 'Desk'
    },

    {
      key: 'days',
      title: 'Pending Days',
      type: 'badge',
      badge: {
        class: 'bg-red-100 text-red-700'
      }
    },
    {
      key: 'fileImportedDate',
      title: 'File Imported Date ',

    }

  ];

  recentFilesColumns: TableColumn[] = [
    
    {
      key: '',
      title: 'S.No.',
      type: 'serialNo',

     // headerClass: 'bg-green-100 text-green-700',
      //cellClass: 'bg-green-50'
    },

    {
      key: 'fileNo',
      title: 'File No'
    },

    {
      key: 'subject',
      title: 'Subject'
    },

    {
      key: 'desk',
      title: 'Desk'
    },

    {
      key: 'receivedDate',
      title: 'Received Date'
    },

    {
      key: 'status',
      title: 'Status',
      type: 'badge',
      badge: {
        class: 'bg-green-100 text-green-700'
      }
    },

    {
      key: 'days',
      title: 'Pending Days',
      type: 'badge',
      badge: {
        class: 'bg-blue-100 text-blue-700'
      }
    }

  ];


  redFlagColumns: TableColumn[] = [

      {
      key: '',
      title: 'S.No.',
      type: 'serialNo',

     // headerClass: 'bg-green-100 text-green-700',
      //cellClass: 'bg-green-50'
    },

   


     {
      key: 'applicationId',
      title: 'Application Id'
    },
 {
      key: 'computerNo',
      title: 'Computer No'
    },

    {
      key: 'fileNo',
      title: 'File No'
    },

    
    {
      key: 'desk',
      title: 'Desk'
    },

    {
      key: 'days',
      title: 'Pending Days',
      type: 'badge',
      badge: {
        class: 'bg-red-100 text-red-700'
      }
    },
    {
      key: 'fileImportedDate',
      title: 'File Imported Date ',

    }


  ];
totalFiles = 0;

get total(): number {
  return this.totalFiles;
}


  // using api

  loadDashboard(): void {

    this.table.loading.set(true);

    const payload = this.apiCommonService.buildDataTablePayload(
      this.table,
      {
        spName: 'w_DashboardForAllRole',
        procedureNo: 3,
        summaryNo: 0
      }
    );

    this.apiCommonService
      .getWithPost(payload, {
        action: 'dashboard'
      })
      .pipe(
        finalize(() => {

          this.table.loading.set(false);

        })
      )
      .subscribe({

        next: (response: any) => {
          console.log('responsemmmmmmmmmmmmmmmmmmmmmmmmmmm', response)

          const result = response.msg;

          this.bindDashboardCards(result.table);

          this.bindDeskWiseChart(result.table1);

          this.bindResolutionChart(result.table2);

          this.bindActivities(result.table3);

          this.bindRecentFiles(result.table4);

          this.bindDelayedFiles(result.table5);

          this.bindRedFlagFiles(result.table6);

        },
        error: () => {

          this.toastr.error('Failed to load dashboard');

        }

      });

  }

  private bindDashboardCards(data: any[]) {

    this.dashboardCards = (data ?? []).map(x => ({
      title: x.title,
      value: x.value,
      change: x.changeText,
      color: x.color,
      icon: x.icon
    }));

  }

private bindRecentFiles(data:any) {

  this.recentFilesTable = (data ?? []).map((x: { fileNo: any; subject: any; desk: any; receivedDate: any; status: any; pendingDays: any; }) => ({
    fileNo: x.fileNo,
    subject: x.subject,
    desk: x.desk,
    receivedDate: x.receivedDate,
    status: x.status,
    days: x.pendingDays
  }));

}

  private bindActivities(data: any[]) {

    this.activities = (data ?? []).map(x => ({
      title: x.title,
      description: x.description,
      time: x.activityTime,
      color: x.color
    }));

  }

  private bindDelayedFiles(data: any[]) {

    this.DelayedFilesTable = (data ?? []).map(x => ({

    
applicationId:x.applicationId,
computerNo:x.computerNo,

      fileNo: x.fileNo,
      desk: x.desk,
      days: x.pendingDays,
      fileImportedDate: x.fileImportedDate
    }));

  }

  private bindRedFlagFiles(data: any[]) {

    this.redFlagFiles = (data ?? []).map(x => ({
    applicationId:x.applicationId,
computerNo:x.computerNo,

      fileNo: x.fileNo,
      desk: x.desk,
      days: x.pendingDays,
      fileImportedDate: x.fileImportedDate
    }));

  }

private bindDeskWiseChart(data: any[]): void {

  console.log('DESK WISE DATA:', data);

  // ==========================================
  // NO DATA
  // ==========================================

  if (!Array.isArray(data) || data.length === 0) {

    this.totalFiles = 0;

    this.deskPercentage = [];

    this.chartOptions = {
      ...this.chartOptions,

      series: [
        {
          name: 'Total Files',
          data: []
        }
      ],

      xaxis: {
        ...this.chartOptions.xaxis,
        categories: []
      },

      chart: {
        ...this.chartOptions.chart,
        width: '100%'
      }
    };

    return;
  }

  // ==========================================
  // ACTUAL VALUES FROM API
  // ==========================================

  const values = data.map(
    x => Number(x?.totalFiles) || 0
  );

  const categories = data.map(
    x => x?.desk || 'Unknown'
  );

  // const colors = data.map(
  //   x => x?.color || '#2563EB'
  // );



  const colors = this.commonServiceService.getDashboardChartColors(data.length);
  // ==========================================
  // ACTUAL TOTAL FILES
  // ==========================================
  // IMPORTANT:
  // Yahan sirf actual API values use hongi.
  // 0.3 wali visual value yahan use nahi hogi.
  // ==========================================

  this.totalFiles = values.reduce(
    (sum, value) => sum + value,
    0
  );

  console.log('ACTUAL TOTAL FILES:', this.totalFiles);

  // ==========================================
  // DESK PERCENTAGE
  // ==========================================

  this.deskPercentage = data.map(x => ({
    desk: x?.desk || 'Unknown',
    percentage: Number(x?.percentage) || 0,
    totalFiles: Number(x?.totalFiles) || 0
  }));

  // ==========================================
  // VISUAL VALUES
  // ==========================================
  // Zero value ke bar ko visible rakhne ke liye
  // sirf chart mein 0.3 use hoga.
  //
  // Actual value 0 hi rahegi.
  // ==========================================

  const visualValues = values.map(
    value => value === 0 ? 0.3 : value
  );

  // ==========================================
  // MAX VALUE
  // ==========================================

  const maxValue = Math.max(...values, 0);

  console.log('Categories:', categories);
  console.log('Actual Values:', values);
  console.log('Visual Values:', visualValues);
  console.log('Colors:', colors);
  console.log('Max Value:', maxValue);

  // ==========================================
  // Y AXIS SCALE
  // ==========================================

  let yAxisMax: number;
  let yAxisTickAmount: number;

  if (maxValue <= 5) {

    // 0 - 5
    yAxisMax = 5;
    yAxisTickAmount = 5;

  } else {

    // 10, 20, 30, 40...
    yAxisMax =
      Math.ceil(maxValue / 10) * 10;

    yAxisTickAmount =
      yAxisMax / 10;
  }

  console.log('Y Axis Max:', yAxisMax);
  console.log(
    'Y Axis Tick Amount:',
    yAxisTickAmount
  );

  // ==========================================
  // DYNAMIC CHART WIDTH
  // ==========================================

  const minBarWidth = 70;

  const chartWidth = Math.max(
    data.length * minBarWidth,
    100
  );

  // ==========================================
  // CHART OPTIONS
  // ==========================================

  this.chartOptions = {

    ...this.chartOptions,

    // ==========================================
    // CHART
    // ==========================================

    chart: {

      ...this.chartOptions.chart,

      type: 'bar',

      width: chartWidth
    },

    // ==========================================
    // SERIES
    // ==========================================

    series: [
      {
        name: 'Total Files',

        // IMPORTANT:
        // Chart visualValues use karega
        data: visualValues
      }
    ],

    // ==========================================
    // X AXIS
    // ==========================================

    xaxis: {

      ...this.chartOptions.xaxis,

      categories: categories,

      labels: {

        ...this.chartOptions.xaxis?.labels,

        rotate: -35,

        trim: false,

        hideOverlappingLabels: false,

        style: {
          fontSize: '11px'
        }
      }
    },

    // ==========================================
    // Y AXIS
    // ==========================================

    yaxis: {

      ...this.chartOptions.yaxis,

      min: 0,

      max: yAxisMax,

      tickAmount: yAxisTickAmount,

      labels: {

        formatter: (value: number) =>
          Math.round(value).toString()
      }
    },

    // ==========================================
    // COLORS
    // ==========================================

    colors: colors,

    // ==========================================
    // BAR
    // ==========================================

    plotOptions: {

      ...this.chartOptions.plotOptions,

      bar: {

        ...this.chartOptions.plotOptions?.bar,

        horizontal: false,

        distributed: true,

        columnWidth: '8%',

        borderRadius: 6,

        dataLabels: {
          position: 'top'
        }
      }
    },

    // ==========================================
    // DATA LABELS
    // ==========================================

    dataLabels: {

      enabled: true,

      offsetY: -20,

      formatter: (
        value: number,
        opts: any
      ) => {

        // Actual API value
        const actualValue =
          values[opts.dataPointIndex] ?? 0;

        return Math.round(
          actualValue
        ).toString();
      },

      style: {

        fontSize: '12px',

        fontWeight: '600',

        colors: ['#111827']
      }
    },

    // ==========================================
    // TOOLTIP
    // ==========================================

    tooltip: {

      y: {

        formatter: (
          value: number,
          opts: any
        ) => {

          // Actual API value
          const actualValue =
            values[opts.dataPointIndex] ?? 0;

          return `${Math.round(actualValue)} Files`;
        }
      }
    }
  };

  // ==========================================
  // FINAL DEBUG
  // ==========================================

  console.log(
    'FINAL TOTAL FILES:',
    this.totalFiles
  );
}

  // private bindDeskPercentage(data: any) {

  //   const total = data.reduce((s: number, x: { totalFiles: any; }) => s + Number(x.totalFiles), 0);

  //   this.deskPercentage = data.map((x: { desk: any; totalFiles: number; }) => ({
  //     desk: x.desk,
  //     percentage: total ? ((x.totalFiles * 100) / total).toFixed(1) : 0
  //   }));

  // }

  // private bindResolutionChart(summary: any[], data: any[]): void {

  //   const overall = summary?.[0]?.overallRate ?? 0;
  //   const improvement = summary?.[0]?.improvement ?? 0;

  //   this.applicationStatusChart = {
  //     ...this.applicationStatusChart,
  //     series: (data ?? []).map(x => Number(x.resolutionRate)),
  //     labels: (data ?? []).map(x => x.desk)
  //   };

  //   this.applicationStatusChart.plotOptions.pie.donut.labels.value.formatter =
  //     () => `${overall}%`;

  //   this.applicationStatusChart.plotOptions.pie.donut.labels.total.formatter =
  //     () => `↑ ${improvement}%`;

  // }


private bindResolutionChart(data: any[]): void {

  const deskData = (data ?? [])
    .filter(x => x != null)
    .map(x => ({

      desk:
        String(x.desk ?? 'Unknown'),

      totalFiles:
        Number(x.totalFiles ?? 0),

      closedFiles:
        Number(x.closedFiles ?? 0),

      resolutionRate:
        Number(x.resolutionRate ?? 0)

    }));


  // ============================================================
  // OVERALL CALCULATION
  // ============================================================

  const totalFiles =
    deskData.reduce(
      (sum, x) =>
        sum + x.totalFiles,
      0
    );


  const closedFiles =
    deskData.reduce(
      (sum, x) =>
        sum + x.closedFiles,
      0
    );


  const overallRate =
    totalFiles > 0
      ? Number(
          (
            closedFiles /
            totalFiles *
            100
          ).toFixed(2)
        )
      : 0;


  // ============================================================
  // DESK-WISE SERIES
  // ============================================================

  const series =
    deskData.map(
      x => x.resolutionRate
    );


  const labels =
    deskData.map(
      x => x.desk
    );


  // ============================================================
  // DYNAMIC COLORS
  // ============================================================

  const colors =
    this.commonServiceService.getDashboardChartColors(
      deskData.length
    );


  // ============================================================
  // UPDATE CHART
  // ============================================================

  this.applicationStatusChart = {

    ...this.applicationStatusChart,

    // Desk-wise resolution rates
    series,

    // Desk names
    labels,

    // Dynamic colors
    colors,

    // IMPORTANT
    // Keep original data for tooltip
    deskData,

    // Overall information
    totalFiles,

    closedFiles,


    plotOptions: {

      ...this.applicationStatusChart
        .plotOptions,

      pie: {

        ...this.applicationStatusChart
          .plotOptions
          .pie,

        donut: {

          ...this.applicationStatusChart
            .plotOptions
            .pie
            .donut,

          labels: {

            ...this.applicationStatusChart
              .plotOptions
              .pie
              .donut
              .labels,

            value: {

              ...this.applicationStatusChart
                .plotOptions
                .pie
                .donut
                .labels
                .value,

              // On hover this will show
              // the selected desk's rate.
              formatter: (
                value: string
              ) => {

                return `${Number(value).toFixed(2)}%`;
              }
            },

            total: {

              ...this.applicationStatusChart
                .plotOptions
                .pie
                .donut
                .labels
                .total,

              // Overall when no slice is selected
              formatter: () => {

                return `${overallRate}%`;
              }
            }
          }
        }
      }
    }
  };
}

// showDocumentModal = false;


// // ==============================
// // OPEN
// // ==============================

// openDocumentModal(): void {
//   this.showDocumentModal = true;
// }


// // ==============================
// // CLOSE
// // ==============================

// closeDocumentModal(): void {
//   this.showDocumentModal = false;
// }





//new code 



// getDeskChartWidth(): number {

//   const deskCount =
//     this.chartOptions.xaxis?.categories?.length || 0;

//   /*
//    * 80px minimum space for every desk.
//    * Increase this if desk names are longer.
//    */
//   const calculatedWidth = deskCount * 80;

//   /*
//    * Minimum chart width.
//    * This keeps small datasets responsive.
//    */
//   return Math.max(calculatedWidth, 500);
// }


getDeskChartWidth(): number {

  const count =
    this.chartOptions?.xaxis?.categories?.length ?? 0;


  // ==========================================================
  // NO DATA
  // ==========================================================

  if (count === 0) {
    return 0;
  }


  // ==========================================================
  // AVAILABLE CONTAINER WIDTH
  // ==========================================================
  //
  // We don't want to make the chart unnecessarily small.
  //
  // The parent container is approximately:
  //
  // xl:col-span-8
  //
  // So for normal number of desks the chart should occupy
  // the complete available width.
  //
  // ==========================================================

  const container =
    document.querySelector(
      '#deskChartContainer'
    ) as HTMLElement | null;


  const availableWidth =
    container?.clientWidth || 700;


  // ==========================================================
  // MINIMUM WIDTH REQUIRED PER BAR
  // ==========================================================
  //
  // Each desk should have enough space for:
  //
  //      BAR
  //      LABEL
  //
  // ==========================================================

  const minBarWidth = 85;


  // ==========================================================
  // REQUIRED WIDTH FOR ALL BARS
  // ==========================================================

  const requiredWidth =
    count * minBarWidth;


  // ==========================================================
  // FINAL WIDTH
  //
  // If required width is smaller than available width:
  //
  //     use full available width
  //
  // If required width is larger:
  //
  //     increase chart width
  //     horizontal scroll appears
  //
  // ==========================================================

  return Math.max(
    availableWidth,
    requiredWidth
  );
}




}