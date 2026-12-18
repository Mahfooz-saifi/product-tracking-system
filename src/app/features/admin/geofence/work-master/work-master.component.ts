import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';
import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';
import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';


@Component({
  selector: 'app-work-master',

  standalone: true,

  imports: [
    CommonModule,
    CommonReusableTableComponent
  ],

  templateUrl: './work-master.component.html',

  styleUrl: './work-master.component.css'
})
export class WorkMasterComponent extends AdminTableBaseComponent implements OnInit {



  // =========================================================
  // TABLE COLUMNS
  // =========================================================

  columns:TableColumn[] = [

    {
    key: '',
    title: 'S.No.',
    type: 'serialNo'
  },

    {
      key: 'workId',
      title: 'Work ID'
    },

    {
      key: 'zoneName',
      title: 'Zone'
    },

    {
      key: 'districtName',
      title: 'District'
    },

    {
      key: 'roadCode',
      title: 'Road Code'
    },

    {
      key: 'roadName',
      title: 'Road Name'
    },

    {
      key: 'workName',
      title: 'Name of Work'
    },

    {
      key: 'totalLength',
      title: 'Length'
    },

    {
      key: 'estimatedCost',
      title: 'Estimated Cost'
    },

    {
      key: 'workStatus',
      title: 'Work Status'
    },

    {
      key: 'geofenceStatus',
      title: 'Geofence Status'
    }

  ];


  // =========================================================
  // DUMMY WORK MASTER DATA
  // =========================================================

  dummyWorkMasterData = [

    {
      srNo: 1,
      workId: 'WORK-2026-001',
      zoneName: 'Lucknow',
      districtName: 'Lucknow',
      divisionName: 'Lucknow Construction Division-1',
      roadCode: 'SH-25',
      roadName: 'Lucknow - Hardoi Road',
      schemeName: 'State Road Fund',
      workType: 'Widening & Strengthening',
      workName: 'Widening & Strengthening of Lucknow - Hardoi Road',
      fromChainage: '0.000',
      toChainage: '12.500',
      totalLength: '12.500 KM',
      estimatedCost: '18.75 Cr',
      contractorName: 'ABC Infrastructure Pvt. Ltd.',
      startDate: '15 Jan 2026',
      completionDate: '14 Jan 2027',
      workStatus: 'In Progress',
      geofenceStatus: 'Mapped'
    },

    {
      srNo: 2,
      workId: 'WORK-2026-002',
      zoneName: 'Kanpur',
      districtName: 'Kanpur Nagar',
      divisionName: 'Kanpur Construction Division-2',
      roadCode: 'NH-19',
      roadName: 'Kanpur - Prayagraj Road',
      schemeName: 'CRIF',
      workType: 'Special Repair',
      workName: 'Special Repair of Kanpur - Prayagraj Road',
      fromChainage: '25.000',
      toChainage: '38.250',
      totalLength: '13.250 KM',
      estimatedCost: '14.20 Cr',
      contractorName: 'Sharma Construction Co.',
      startDate: '10 Feb 2026',
      completionDate: '09 Aug 2026',
      workStatus: 'In Progress',
      geofenceStatus: 'Mapped'
    },

    {
      srNo: 3,
      workId: 'WORK-2026-003',
      zoneName: 'Prayagraj',
      districtName: 'Prayagraj',
      divisionName: 'Prayagraj Construction Division',
      roadCode: 'MDR-12',
      roadName: 'Prayagraj - Phulpur Road',
      schemeName: 'State Plan',
      workType: 'New Construction',
      workName: 'Construction of Prayagraj - Phulpur Connecting Road',
      fromChainage: '0.000',
      toChainage: '8.750',
      totalLength: '8.750 KM',
      estimatedCost: '22.40 Cr',
      contractorName: 'UP Buildcon Pvt. Ltd.',
      startDate: '01 Mar 2026',
      completionDate: '28 Feb 2027',
      workStatus: 'Not Started',
      geofenceStatus: 'Pending'
    },

    {
      srNo: 4,
      workId: 'WORK-2026-004',
      zoneName: 'Agra',
      districtName: 'Agra',
      divisionName: 'Agra Provincial Division',
      roadCode: 'SH-62',
      roadName: 'Agra - Fatehpur Sikri Road',
      schemeName: 'State Road Fund',
      workType: 'Periodic Renewal',
      workName: 'Periodic Renewal of Agra - Fatehpur Sikri Road',
      fromChainage: '10.000',
      toChainage: '22.600',
      totalLength: '12.600 KM',
      estimatedCost: '9.85 Cr',
      contractorName: 'Singh Roadways Pvt. Ltd.',
      startDate: '20 Jan 2026',
      completionDate: '19 Jul 2026',
      workStatus: 'In Progress',
      geofenceStatus: 'Mapped'
    },

    {
      srNo: 5,
      workId: 'WORK-2026-005',
      zoneName: 'Varanasi',
      districtName: 'Varanasi',
      divisionName: 'Varanasi Construction Division-1',
      roadCode: 'ODR-08',
      roadName: 'Varanasi - Chandauli Road',
      schemeName: 'NABARD',
      workType: 'Strengthening',
      workName: 'Strengthening of Varanasi - Chandauli Road',
      fromChainage: '5.000',
      toChainage: '19.850',
      totalLength: '14.850 KM',
      estimatedCost: '16.60 Cr',
      contractorName: 'Eastern Infrastructure Ltd.',
      startDate: '05 Feb 2026',
      completionDate: '04 Feb 2027',
      workStatus: 'In Progress',
      geofenceStatus: 'Mapped'
    },

    {
      srNo: 6,
      workId: 'WORK-2026-006',
      zoneName: 'Gorakhpur',
      districtName: 'Gorakhpur',
      divisionName: 'Gorakhpur Provincial Division',
      roadCode: 'MDR-45',
      roadName: 'Gorakhpur - Campierganj Road',
      schemeName: 'State Plan',
      workType: 'Road Construction',
      workName: 'Construction & Improvement of Gorakhpur - Campierganj Road',
      fromChainage: '0.000',
      toChainage: '16.200',
      totalLength: '16.200 KM',
      estimatedCost: '28.35 Cr',
      contractorName: 'Purvanchal Infra Projects',
      startDate: '12 Mar 2026',
      completionDate: '11 Mar 2027',
      workStatus: 'In Progress',
      geofenceStatus: 'Mapped'
    },

    {
      srNo: 7,
      workId: 'WORK-2026-007',
      zoneName: 'Bareilly',
      districtName: 'Bareilly',
      divisionName: 'Bareilly Construction Division',
      roadCode: 'SH-33',
      roadName: 'Bareilly - Pilibhit Road',
      schemeName: 'CRIF',
      workType: 'Widening',
      workName: 'Widening of Bareilly - Pilibhit Road',
      fromChainage: '32.000',
      toChainage: '47.500',
      totalLength: '15.500 KM',
      estimatedCost: '31.25 Cr',
      contractorName: 'Northern Roads Corporation',
      startDate: '01 Apr 2026',
      completionDate: '31 Mar 2027',
      workStatus: 'Not Started',
      geofenceStatus: 'Pending'
    },

    {
      srNo: 8,
      workId: 'WORK-2026-008',
      zoneName: 'Meerut',
      districtName: 'Meerut',
      divisionName: 'Meerut Provincial Division',
      roadCode: 'ODR-21',
      roadName: 'Meerut - Mawana Road',
      schemeName: 'State Road Fund',
      workType: 'Special Repair',
      workName: 'Special Repair of Meerut - Mawana Road',
      fromChainage: '8.500',
      toChainage: '20.000',
      totalLength: '11.500 KM',
      estimatedCost: '11.75 Cr',
      contractorName: 'Western UP Contractors',
      startDate: '15 Dec 2025',
      completionDate: '14 Jun 2026',
      workStatus: 'Completed',
      geofenceStatus: 'Mapped'
    },

    {
      srNo: 9,
      workId: 'WORK-2026-009',
      zoneName: 'Ayodhya',
      districtName: 'Ayodhya',
      divisionName: 'Ayodhya Construction Division',
      roadCode: 'MDR-67',
      roadName: 'Ayodhya - Rudauli Road',
      schemeName: 'NABARD',
      workType: 'New Construction',
      workName: 'Construction of Ayodhya - Rudauli Link Road',
      fromChainage: '0.000',
      toChainage: '9.300',
      totalLength: '9.300 KM',
      estimatedCost: '19.90 Cr',
      contractorName: 'Awadh Construction Group',
      startDate: '20 Mar 2026',
      completionDate: '19 Mar 2027',
      workStatus: 'Not Started',
      geofenceStatus: 'Pending'
    },

    {
      srNo: 10,
      workId: 'WORK-2026-010',
      zoneName: 'Jhansi',
      districtName: 'Jhansi',
      divisionName: 'Jhansi Provincial Division',
      roadCode: 'SH-09',
      roadName: 'Jhansi - Lalitpur Road',
      schemeName: 'State Plan',
      workType: 'Widening & Strengthening',
      workName: 'Widening & Strengthening of Jhansi - Lalitpur Road',
      fromChainage: '40.000',
      toChainage: '58.750',
      totalLength: '18.750 KM',
      estimatedCost: '36.80 Cr',
      contractorName: 'Bundelkhand Engineering Works',
      startDate: '01 Feb 2026',
      completionDate: '31 Jan 2027',
      workStatus: 'In Progress',
      geofenceStatus: 'Mapped'
    }

  ];


  // =========================================================
  // INIT
  // =========================================================

  ngOnInit(): void {

    this.loadDummyData();

  }


  // =========================================================
  // LOAD DUMMY DATA
  // =========================================================

  loadDummyData(): void {

    this.table.loading.set(true);


    setTimeout(() => {

      this.table.tableData.set(
        this.dummyWorkMasterData
      );


      this.table.totalRecords.set(
        this.dummyWorkMasterData.length
      );


      this.table.loading.set(false);

    }, 300);

  }


  // =========================================================
  // EXPORT EXCEL
  // =========================================================

  exportExcel(): void {

    console.log(
      'EXPORT WORK MASTER DATA =>',
      this.dummyWorkMasterData
    );

    /*
    Future:
    this.apiCommonService.exportToExcel(
      this.dummyWorkMasterData,
      'Work Master Report'
    );
    */

  }

}