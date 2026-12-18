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
import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';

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

  imports: [NgClass, NgApexchartsModule, CommonReusableTableComponent, ChartComponent, CommonModule,CommonModalComponent,

  ],


  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})

export class DashboardComponent extends AdminTableBaseComponent implements OnInit {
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

        procedureNo: 3,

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
          'Dashboard Card Response:?????',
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
        procedureNo: 2,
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


          console.log('result??', result)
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

        columnWidth: '45%',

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


// private bindResolutionChart(data: any[]): void {

//   const deskData = (data ?? [])
//     .filter(x => x != null)
//     .map(x => ({

//       desk:
//         String(x.desk ?? 'Unknown'),

//       totalFiles:
//         Number(x.totalFiles ?? 0),

//       closedFiles:
//         Number(x.closedFiles ?? 0),

//       resolutionRate:
//         Number(x.resolutionRate ?? 0)

//     }));


//   // ============================================================
//   // OVERALL CALCULATION
//   // ============================================================

//   const totalFiles =
//     deskData.reduce(
//       (sum, x) =>
//         sum + x.totalFiles,
//       0
//     );


//   const closedFiles =
//     deskData.reduce(
//       (sum, x) =>
//         sum + x.closedFiles,
//       0
//     );


//   const overallRate =
//     totalFiles > 0
//       ? Number(
//           (
//             closedFiles /
//             totalFiles *
//             100
//           ).toFixed(2)
//         )
//       : 0;


//   // ============================================================
//   // DESK-WISE SERIES
//   // ============================================================

//   const series =
//     deskData.map(
//       x => x.resolutionRate
//     );


//   const labels =
//     deskData.map(
//       x => x.desk
//     );


//   // ============================================================
//   // DYNAMIC COLORS
//   // ============================================================

//   const colors =
//     this.commonServiceService.getDashboardChartColors(
//       deskData.length
//     );


//   // ============================================================
//   // UPDATE CHART
//   // ============================================================

//   this.applicationStatusChart = {

//     ...this.applicationStatusChart,

//     // Desk-wise resolution rates
//     series,

//     // Desk names
//     labels,

//     // Dynamic colors
//     colors,

//     // IMPORTANT
//     // Keep original data for tooltip
//     deskData,

//     // Overall information
//     totalFiles,

//     closedFiles,


//     plotOptions: {

//       ...this.applicationStatusChart
//         .plotOptions,

//       pie: {

//         ...this.applicationStatusChart
//           .plotOptions
//           .pie,

//         donut: {

//           ...this.applicationStatusChart
//             .plotOptions
//             .pie
//             .donut,

//           labels: {

//             ...this.applicationStatusChart
//               .plotOptions
//               .pie
//               .donut
//               .labels,

//             value: {

//               ...this.applicationStatusChart
//                 .plotOptions
//                 .pie
//                 .donut
//                 .labels
//                 .value,

//               // On hover this will show
//               // the selected desk's rate.
//               formatter: (
//                 value: string
//               ) => {

//                 return `${Number(value).toFixed(2)}%`;
//               }
//             },

//             total: {

//               ...this.applicationStatusChart
//                 .plotOptions
//                 .pie
//                 .donut
//                 .labels
//                 .total,

//               // Overall when no slice is selected
//               formatter: () => {

//                 return `${overallRate}%`;
//               }
//             }
//           }
//         }
//       }
//     }
//   };
// }

private bindResolutionChart(data: any[]): void {

  const deskData = (data ?? [])
    .filter(x => x != null)
    .map(x => ({

      desk: String(x.desk ?? 'Unknown'),

      totalFiles: Number(x.totalFiles ?? 0),

      closedFiles: Number(x.closedFiles ?? 0),

      resolutionRate: Number(x.resolutionRate ?? 0)

    }));


  // ============================================================
  // OVERALL CALCULATION
  // ============================================================

  const totalFiles =
    deskData.reduce(
      (sum, x) => sum + x.totalFiles,
      0
    );


  const closedFiles =
    deskData.reduce(
      (sum, x) => sum + x.closedFiles,
      0
    );


  const overallRate =
    totalFiles > 0
      ? Number(
          (
            (closedFiles / totalFiles) * 100
          ).toFixed(2)
        )
      : 0;


  // ============================================================
  // CHECK DATA
  // ============================================================

  const hasData = deskData.length > 0;


  // ============================================================
  // SERIES
  // ============================================================

  /*
   * IMPORTANT:
   *
   * ApexCharts donut/pie does not render a visible slice
   * when the value is 0.
   *
   * Therefore:
   *
   * Data available  -> actual values
   * No data         -> [100]
   *
   * [100] is ONLY for rendering the donut.
   * Actual overall rate remains 0%.
   */

  const series = hasData
    ? deskData.map(
        x => x.resolutionRate
      )
    : [100];


  // ============================================================
  // LABELS
  // ============================================================

  const labels = hasData
    ? deskData.map(
        x => x.desk
      )
    : ['Overall'];


  // ============================================================
  // COLORS
  // ============================================================

  const colors =
    hasData
      ? this.commonServiceService.getDashboardChartColors(
          deskData.length
        )
      : ['#E2E8F0'];


  // ============================================================
  // UPDATE CHART
  // ============================================================

  this.applicationStatusChart = {

    ...this.applicationStatusChart,

    series,

    labels,

    colors,

    deskData,

    totalFiles,

    closedFiles,


    // ==========================================================
    // PLOT OPTIONS
    // ==========================================================

    plotOptions: {

      ...this.applicationStatusChart.plotOptions,

      pie: {

        ...this.applicationStatusChart.plotOptions.pie,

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


            // ==================================================
            // VALUE
            // ==================================================

            value: {

              ...this.applicationStatusChart
                .plotOptions
                .pie
                .donut
                .labels
                .value,

              formatter: (
                value: string
              ) => {

                /*
                 * Empty data:
                 *
                 * series = [100]
                 *
                 * But we don't want to show 100%.
                 */

                if (!hasData) {
                  return '0%';
                }

                return `${Number(value).toFixed(2)}%`;
              }
            },


            // ==================================================
            // TOTAL / CENTER
            // ==================================================

            total: {

              ...this.applicationStatusChart
                .plotOptions
                .pie
                .donut
                .labels
                .total,

              show: true,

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



// private getChartColors(count: number): string[] {

//   const palette = [
//     '#1D73E8',
//     '#F57C00',
//     '#43A047',
//     '#673AB7',
//     '#E53935',
//     '#00897B',
//     '#6D4C41',
//     '#3949AB',
//     '#00ACC1',
//     '#8E24AA',
//     '#7CB342',
//     '#FB8C00',
//     '#546E7A',
//     '#D81B60',
//     '#5E35B1'
//   ];

//   return Array.from(
//     { length: count },
//     (_, index) => palette[index % palette.length]
//   );
// }
}