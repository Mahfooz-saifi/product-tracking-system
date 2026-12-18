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
import { dmOperatorTableBaseComponent } from '../../../../core/base/dmOperator-table-base.component';
import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';
import { finalize } from 'rxjs';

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

  imports: [NgClass, NgApexchartsModule, CommonReusableTableComponent, ChartComponent, CommonModule],


  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})

export class DashboardComponent extends dmOperatorTableBaseComponent implements OnInit {
  deskPercentage: any = [];

  // TOP KPI CARDS
  ngOnInit(): void {
     this.loadDashboard()

  }

  dashboardCards = [

    {
      title: 'Total Files',
      value: '850',
      change: '35 Today',
      color: 'blue',
      icon: 'folder'
    },

    {
      title: 'In Progress',
      value: '68',
      change: '8%',
      color: 'amber',
      icon: 'pending'
    },

    {
      title: 'Closed',
      value: '748',
      change: '42 Today',
      color: 'green',
      icon: 'check'
    },

    {
      title: 'Delayed (>7 Days)',
      value: '34',
      change: '4%',
      color: 'red',
      icon: 'clock'
    },

    {
      title: "Today's Import",
      value: '125',
      change: '03:00 PM',
      color: 'purple',
      icon: 'download'
    },

    {
      title: 'Red Flag Files',
      value: '8',
      change: 'Needs Attention',
      color: 'red',
      icon: 'flag'
    }

  ];


  // APPLICATION STATUS DONUT CHART

  applicationStatusChart = {

    series: [91.8, 65.5, 91.3, 96.7],

    chart: {
      type: 'donut' as const,
      height: 240,
      toolbar: {
        show: false
      }
    },

    labels: [
      'RA PATAL',
      'LRC PATAL',
      'CRA PATAL',
      'LBC PATAL'
    ],

    colors: [
      '#1D73E8',
      '#F57C00',
      '#43A047',
      '#673AB7'
    ],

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

            name: {
              show: true,
              offsetY: -18,
              color: '#64748B',
              fontSize: '13px'
            },

            value: {
              show: true,
              offsetY: 6,
              fontSize: '34px',
              fontWeight: '700',
              color: '#0F172A',
              formatter: () => '86.2%'
            },

            total: {
              show: true,
              label: 'Overall',
              color: '#64748B',
              fontSize: '13px',
              formatter: () => '↑ 3.4%'
            }

          }
        }
      }
    },

    legend: <ApexLegend>{
      show: true,
      position: 'right',
      horizontalAlign: 'center',
      fontSize: '12px',

      itemMargin: {
        vertical: 10
      },

      markers: {
        width: 10,
        height: 10,
        radius: 10
      },

      formatter(seriesName, opts) {
        return `${seriesName}      ${opts.w.globals.series[opts.seriesIndex]}%`;
      }
    }

  };


  chartOptions: any = {

    series: [
      {
        name: 'Total Files',
        data: [245, 180, 115, 310]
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
        columnWidth: '42%',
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
      categories: [
        'RA PATAL',
        'LRC PATAL',
        'CRA PATAL',
        'LBC PATAL'
      ],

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


  deskWiseData = [
    {
      desk: 'RA PATAL',
      totalFiles: 245
    },
    {
      desk: 'LRC PATAL',
      totalFiles: 180
    },
    {
      desk: 'CRA PATAL',
      totalFiles: 115
    },
    {
      desk: 'LBC PATAL',
      totalFiles: 310
    }
  ];




  activities = [
    {
      title: 'File Assigned',
      description: 'DM202600125 assigned to RA Patal',
      time: '10 Min Ago',
      color: 'blue'
    },
    {
      title: 'File Verified',
      description: 'LRC completed verification',
      time: '25 Min Ago',
      color: 'green'
    },
    {
      title: 'File Closed',
      description: 'Mutation Order Issued',
      time: '1 Hour Ago',
      color: 'emerald'
    },
    {
      title: 'New Import',
      description: '125 files imported from CRU',
      time: '2 Hours Ago',
      color: 'purple'
    },
    {
      title: 'Red Flag',
      description: '8 files crossed SLA',
      time: 'Today',
      color: 'red'
    }
  ];


  recentFilesColumns: TableColumn[] = [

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
      key: 'desk',
      title: 'Received Date',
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

  recentFilesTable = [
    {
      fileNo: 'DM202600125',
      subject: 'Land Mutation',
      desk: 'RA PATAL',
      status: 'Pending',
      days: 1
    },
    {
      fileNo: 'DM202600124',
      subject: 'Revenue Appeal',
      desk: 'LRC PATAL',
      status: 'In Progress',
      days: 2
    }
  ];


  DelayedFilesTable = [
    {
      fileNo: 'DM202600097',
      desk: 'RA PATAL',
      days: 12,
      officer: 'Rajesh'
    },
    {
      fileNo: 'DM202600086',
      desk: 'CRA PATAL',
      days: 10,
      officer: 'Raj Kumar'
    },

    {
      fileNo: 'DM202600086',
      desk: 'CRA PATAL',
      days: 10,
      officer: 'Rajesh Kumar'
    }
  ];


  redFlagFiles = [
    {
      fileNo: 'DM202600097',
      subject: 'Revenue Appeal',
      days: 12
    },
    {
      fileNo: 'DM202600086',
      subject: 'Land Dispute',
      days: 10
    }
  ];

  DelayedFilesColumns: TableColumn[] = [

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
      key: 'officer',
      title: 'Officer',

    }

  ];




  redFlagColumns: TableColumn[] = [

    {
      key: 'fileNo',
      title: 'File No'
    },

    {
      key: 'subject',
      title: 'Subject'
    },

    {
      key: 'days',
      title: 'Days',
      type: 'badge',
      badge: {
        class: 'bg-red-600 text-white'
      }
    }

  ];
  get total(): number {
    return (this.chartOptions.series?.[0]?.data as number[] ?? [])
      .reduce((sum, value) => sum + value, 0);
  }


  // using api

  loadDashboard(): void {

    this.table.loading.set(true);

    const payload = this.apiCommonService.buildDataTablePayload(
      this.table,
      {
        spName: 'w_DashboardForAllRole',
        procedureNo: 1,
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



          console.log('response????????????????!!!!!!!!!!!!!??????', response)
          const result = response.msg;

          this.bindDashboardCards(result.table);
          this.bindApplicationStatus(result.table1);
          this.bindDeskWiseChart(result.table2);
          this.bindDeskPercentage(result.table2);
          this.bindRecentActivity(result.table3);
          this.bindRecentFiles(result.table4);
          this.bindDelayedFiles(result.table5);
          this.bindRedFlagFiles(result.table6);

         // this.bindBottomMetrics(result?.table7);

        },

        error: () => {

          this.toastr.error('Failed to load dashboard');

        }

      });

  }


  private bindApplicationStatus(data: any[]) {

    if (!data?.length) return;

    this.applicationStatusChart.series =
      data.map(x => Number(x.percentage));

    this.applicationStatusChart.labels =
      data.map(x => x.desk);
  }





  // private bindRecentApplications(data:any[]):void{

  //    this.recentApplicationsTable=data??[];

  // }


  // private bindNotifications(data:any[]):void{

  //    this.notifications=data??[];

  // }

  // private bindCertificateSummary(data:any[]):void{

  //  if(!data?.length) return;

  //  this.certificateSummary=data[0];

  // }

  // private bindBottomMetrics(data: any[]): void {

  //   if (!data?.length) return;

  //   const x = data[0];

  //   this.bottomMetrics = [

  //     {

  //       title: 'Total Active Users',

  //       value: x.totalUsers,

  //       subTitle: 'Online Today',

  //       subValue: x.onlineUsers,

  //       color: 'bg-blue-600',

  //       icon: 'users'

  //     },

  //     {

  //       title: 'Total Tehsils',

  //       value: x.totalTehsil,

  //       subTitle: `RI : ${x.totalRi} | Lekhpal : ${x.totalLekhpal}`,

  //       subValue: '',

  //       color: 'bg-green-600',

  //       icon: 'map'

  //     },

  //     {

  //       title: 'Total Lekhpals',

  //       value: x.totalLekhpal,

  //       subTitle: 'Active',

  //       subValue: x.activeLekhpal,

  //       color: 'bg-orange-500',

  //       icon: 'user'

  //     },

  //     {

  //       title: 'Issued Certificates',

  //       value: x.totalCertificates,

  //       subTitle: 'Year',

  //       subValue: x.finYear,

  //       color: 'bg-violet-600',

  //       icon: 'document'

  //     },

  //     {

  //       title: 'Average Disposal Time',

  //       value: x.avgDays,

  //       subTitle: 'Last 6 Months',

  //       subValue: '',

  //       color: 'bg-cyan-600',

  //       icon: 'clock'

  //     }

  //   ];

  // }



  private bindDashboardCards(data: any[]) {
    if (!data?.length) return;

    const x = data[0];

    this.dashboardCards = [
      {
        title: 'Total Files',
        value: x.totalFiles,
        change: `${x.todayFiles} Today`,
        color: 'blue',
        icon: 'folder'
      },
      {
        title: 'In Progress',
        value: x.inProgress,
        change: `${x.inProgressPercent}%`,
        color: 'amber',
        icon: 'pending'
      },
      {
        title: 'Closed',
        value: x.closed,
        change: `${x.closedToday} Today`,
        color: 'green',
        icon: 'check'
      },
      {
        title: 'Delayed (>7 Days)',
        value: x.delayed,
        change: `${x.delayedPercent}%`,
        color: 'red',
        icon: 'clock'
      },
      {
        title: "Today's Import",
        value: x.todayImport,
        change: x.importTime,
        color: 'purple',
        icon: 'download'
      },
      {
        title: 'Red Flag Files',
        value: x.redFlag,
        change: 'Needs Attention',
        color: 'red',
        icon: 'flag'
      }
    ];
  }

  private bindRecentFiles(data: any[]) {
    this.recentFilesTable = data ?? [];
  }

  private bindRecentActivity(data: any[]) {
    this.activities = data ?? [];
  }

  private bindDelayedFiles(data: any[]) {
    this.DelayedFilesTable = data ?? [];
  }

  private bindRedFlagFiles(data: any[]) {
    this.redFlagFiles = data ?? [];
  }

  private bindDeskWiseChart(data: any[]) {

    if (!data?.length) return;

    this.chartOptions = {
      ...this.chartOptions,

      series: [{
        name: 'Total Files',
        data: data.map(x => Number(x.totalFiles))
      }],

      xaxis: {
        ...this.chartOptions.xaxis,
        categories: data.map(x => x.desk)
      }
    };
  }

  private bindDeskPercentage(data: any[]) {

    const total = data.reduce((s, x) => s + Number(x.totalFiles), 0);

    this.deskPercentage = data.map(x => ({

      desk: x.desk,

      percentage: total ? ((x.totalFiles * 100) / total).toFixed(1) : 0

    }));

  }


  // private bindMonthlyTrend(data: any[]): void {

  //   if (!data?.length) return;

  //   this.monthlyTrendChart = {

  //     ...this.monthlyTrendChart,

  //     series: [
  //       {
  //         name: 'Applications',
  //         data: data.map(x => x.applications)
  //       }
  //     ],

  //     xaxis: {
  //       ...this.monthlyTrendChart.xaxis,
  //       categories: data.map(x => x.month)
  //     }

  //   };

  // }
}