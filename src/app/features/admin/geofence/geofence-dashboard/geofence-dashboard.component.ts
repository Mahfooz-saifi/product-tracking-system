import {
  Component,
  OnInit,
  ViewChild
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  NgApexchartsModule,
  ChartComponent,
  ApexChart,
  ApexAxisChartSeries,
  ApexDataLabels,
  ApexXAxis,
  ApexYAxis,
  ApexStroke,
  ApexTooltip,
  ApexLegend,
  ApexPlotOptions,
  ApexFill,
  ApexGrid,
  ApexNonAxisChartSeries,
  ApexResponsive
} from 'ng-apexcharts';

export type BarChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  plotOptions: ApexPlotOptions;
  dataLabels: ApexDataLabels;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  grid: ApexGrid;
  tooltip: ApexTooltip;
  colors: string[];
};

export type DonutChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  legend: ApexLegend;
  responsive: ApexResponsive[];
  dataLabels: ApexDataLabels;
  colors: string[];
};

@Component({
  selector: 'app-geofence-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NgApexchartsModule
  ],
  templateUrl: './geofence-dashboard.component.html',
  styleUrl: './geofence-dashboard.component.css'
})
export class GeofenceDashboardComponent implements OnInit {

  @ViewChild('barChart')
  barChart!: ChartComponent;

  @ViewChild('donutChart')
  donutChart!: ChartComponent;


  // =========================================================
  // KPI DATA
  // =========================================================

  stats = [
    {
      title: 'Chief Engineer',
      value: 18,
      short: 'CE',
      icon: 'fa-user-tie',
      theme: 'sky'
    },
    {
      title: 'Superintending Engineer',
      value: 34,
      short: 'SE',
      icon: 'fa-users',
      theme: 'emerald'
    },
    {
      title: 'Executive Engineer',
      value: 194,
      short: 'EE',
      icon: 'fa-user-gear',
      theme: 'indigo'
    },
    {
      title: 'Assistant Engineer',
      value: 675,
      short: 'AE',
      icon: 'fa-helmet-safety',
      theme: 'amber'
    },
    {
      title: 'Junior Engineer',
      value: 322,
      short: 'JE',
      icon: 'fa-person-digging',
      theme: 'rose'
    }
  ];


  operationalStats = [
    {
      title: 'Active Geofences',
      value: 248,
      icon: 'fa-draw-polygon',
      subtitle: 'Road stretches'
    },
    {
      title: 'Live Officers',
      value: 156,
      icon: 'fa-location-dot',
      subtitle: 'GPS active'
    },
    {
      title: 'Assigned Works',
      value: 892,
      icon: 'fa-road',
      subtitle: 'Current allocation'
    },
    {
      title: 'Boundary Alerts',
      value: 12,
      icon: 'fa-triangle-exclamation',
      subtitle: 'Requires review'
    }
  ];


  recentActivities = [
    {
      officer: 'Arshad Khan',
      role: 'JE',
      work: 'UP27VR2062',
      status: 'Inside Geofence',
      time: '2 min ago',
      type: 'success'
    },
    {
      officer: 'Akash Yadav',
      role: 'AE',
      work: 'UP27VR1045',
      status: 'Inspection Started',
      time: '8 min ago',
      type: 'info'
    },
    {
      officer: 'Deepak Singh',
      role: 'JE',
      work: 'UP27VR2061',
      status: 'Out of Boundary',
      time: '12 min ago',
      type: 'danger'
    },
    {
      officer: 'Surya Mani Mishra',
      role: 'AE',
      work: 'UP27VR2062',
      status: 'GPS Synchronized',
      time: '18 min ago',
      type: 'success'
    }
  ];


  // =========================================================
  // BAR CHART
  // =========================================================

  public barChartOptions!: Partial<BarChartOptions>;


  // =========================================================
  // DONUT CHART
  // =========================================================

  public donutChartOptions!: Partial<DonutChartOptions>;


  ngOnInit(): void {

    this.initializeCharts();

  }


  initializeCharts(): void {

    const values =
      this.stats.map(x => x.value);

    const labels =
      this.stats.map(x => x.short);


    this.barChartOptions = {

      series: [
        {
          name: 'Officers',
          data: values
        }
      ],

      chart: {
        type: 'bar',
        height: 320,
        toolbar: {
          show: false
        }
      },

      colors: [
        '#0ea5e9',
        '#10b981',
        '#6366f1',
        '#f59e0b',
        '#f43f5e'
      ],

      plotOptions: {
        bar: {
          borderRadius: 8,
          columnWidth: '48%',
          distributed: true
        }
      },

      dataLabels: {
        enabled: false
      },

      xaxis: {
        categories: labels
      },

      yaxis: {
        labels: {
          formatter: (
            value: number
          ) => Math.round(value).toString()
        }
      },

      grid: {
        borderColor: '#e2e8f0'
      },

      tooltip: {
        y: {
          formatter: (
            value: number
          ) => `${value} Officers`
        }
      }

    };


    this.donutChartOptions = {

      series: values,

      chart: {
        type: 'donut',
        height: 320
      },

      labels:
        this.stats.map(x => x.title),

      colors: [
        '#0ea5e9',
        '#10b981',
        '#6366f1',
        '#f59e0b',
        '#f43f5e'
      ],

      dataLabels: {
        enabled: false
      },

      legend: {
        position: 'bottom'
      },

      responsive: [
        {
          breakpoint: 768,

          options: {
            chart: {
              height: 300
            },

            legend: {
              position: 'bottom'
            }
          }
        }
      ]

    };

  }


  getTotalOfficers(): number {

    return this.stats.reduce(
      (total, item) =>
        total + item.value,
      0
    );

  }

}
