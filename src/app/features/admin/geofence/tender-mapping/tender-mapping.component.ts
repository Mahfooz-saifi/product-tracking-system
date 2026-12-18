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
  selector: 'app-tender-mapping',

  standalone: true,

  imports: [
    CommonModule,
    CommonReusableTableComponent
  ],

  templateUrl: './tender-mapping.component.html',

  styleUrl: './tender-mapping.component.css'
})
export class TenderMappingComponent extends AdminTableBaseComponent implements OnInit {


  // =========================================================
  // TABLE COLUMNS
  // =========================================================

columns: TableColumn[] = [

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
    key: 'workName',
    title: 'Name of Work',
    width: '300px'
  },

  {
    key: 'tenderNumber',
    title: 'Tender Number',
    width: '200px'
  },

  {
    key: 'tenderDate',
    title: 'Tender Date',
    width: '150px'
  },

  {
    key: 'contractorName',
    title: 'Contractor',
    width: '250px'
  },

  {
    key: 'tenderAmount',
    title: 'Tender Amount',
    width: '180px'
  },

  {
    key: 'mappingStatus',
    title: 'Mapping Status',
    width: '180px'
  }

];


  // =========================================================
  // DUMMY TENDER MAPPING DATA
  // =========================================================

  dummyTenderData = [

    {
      srNo: 1,
      workId: 'WORK-2026-001',
      zoneName: 'Lucknow',
      districtName: 'Lucknow',
      roadCode: 'SH-25',
      workName: 'Widening & Strengthening of Lucknow - Hardoi Road',
      tenderNumber: 'PWD/LKO/2026/001',
      tenderDate: '12 Jan 2026',
      contractorName: 'ABC Infrastructure Pvt. Ltd.',
      tenderAmount: '18.20 Cr',
      mappingStatus: 'Mapped'
    },

    {
      srNo: 2,
      workId: 'WORK-2026-002',
      zoneName: 'Kanpur',
      districtName: 'Kanpur Nagar',
      roadCode: 'NH-19',
      workName: 'Special Repair of Kanpur - Prayagraj Road',
      tenderNumber: 'PWD/KNP/2026/045',
      tenderDate: '28 Jan 2026',
      contractorName: 'Sharma Construction Co.',
      tenderAmount: '13.80 Cr',
      mappingStatus: 'Mapped'
    },

    {
      srNo: 3,
      workId: 'WORK-2026-003',
      zoneName: 'Prayagraj',
      districtName: 'Prayagraj',
      roadCode: 'MDR-12',
      workName: 'Construction of Prayagraj - Phulpur Connecting Road',
      tenderNumber: '-',
      tenderDate: '-',
      contractorName: '-',
      tenderAmount: '-',
      mappingStatus: 'Pending'
    },

    {
      srNo: 4,
      workId: 'WORK-2026-004',
      zoneName: 'Agra',
      districtName: 'Agra',
      roadCode: 'SH-62',
      workName: 'Periodic Renewal of Agra - Fatehpur Sikri Road',
      tenderNumber: 'PWD/AGR/2026/078',
      tenderDate: '05 Feb 2026',
      contractorName: 'Singh Roadways Pvt. Ltd.',
      tenderAmount: '9.40 Cr',
      mappingStatus: 'Mapped'
    },

    {
      srNo: 5,
      workId: 'WORK-2026-005',
      zoneName: 'Varanasi',
      districtName: 'Varanasi',
      roadCode: 'ODR-08',
      workName: 'Strengthening of Varanasi - Chandauli Road',
      tenderNumber: 'PWD/VNS/2026/112',
      tenderDate: '15 Feb 2026',
      contractorName: 'Eastern Infrastructure Ltd.',
      tenderAmount: '16.10 Cr',
      mappingStatus: 'Mapped'
    },

    {
      srNo: 6,
      workId: 'WORK-2026-006',
      zoneName: 'Gorakhpur',
      districtName: 'Gorakhpur',
      roadCode: 'MDR-45',
      workName: 'Construction & Improvement of Gorakhpur - Campierganj Road',
      tenderNumber: 'PWD/GKP/2026/090',
      tenderDate: '21 Feb 2026',
      contractorName: 'Purvanchal Infra Projects',
      tenderAmount: '27.50 Cr',
      mappingStatus: 'Mapped'
    },

    {
      srNo: 7,
      workId: 'WORK-2026-007',
      zoneName: 'Bareilly',
      districtName: 'Bareilly',
      roadCode: 'SH-33',
      workName: 'Widening of Bareilly - Pilibhit Road',
      tenderNumber: '-',
      tenderDate: '-',
      contractorName: '-',
      tenderAmount: '-',
      mappingStatus: 'Pending'
    },

    {
      srNo: 8,
      workId: 'WORK-2026-008',
      zoneName: 'Meerut',
      districtName: 'Meerut',
      roadCode: 'ODR-21',
      workName: 'Special Repair of Meerut - Mawana Road',
      tenderNumber: 'PWD/MRT/2025/189',
      tenderDate: '18 Dec 2025',
      contractorName: 'Western UP Contractors',
      tenderAmount: '11.20 Cr',
      mappingStatus: 'Mapped'
    },

    {
      srNo: 9,
      workId: 'WORK-2026-009',
      zoneName: 'Ayodhya',
      districtName: 'Ayodhya',
      roadCode: 'MDR-67',
      workName: 'Construction of Ayodhya - Rudauli Link Road',
      tenderNumber: '-',
      tenderDate: '-',
      contractorName: '-',
      tenderAmount: '-',
      mappingStatus: 'Pending'
    },

    {
      srNo: 10,
      workId: 'WORK-2026-010',
      zoneName: 'Jhansi',
      districtName: 'Jhansi',
      roadCode: 'SH-09',
      workName: 'Widening & Strengthening of Jhansi - Lalitpur Road',
      tenderNumber: 'PWD/JHS/2026/056',
      tenderDate: '25 Jan 2026',
      contractorName: 'Bundelkhand Engineering Works',
      tenderAmount: '35.90 Cr',
      mappingStatus: 'Mapped'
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
        this.dummyTenderData
      );

      this.table.totalRecords.set(
        this.dummyTenderData.length
      );

      this.table.loading.set(false);

    }, 300);

  }



  // =========================================================
  // EXPORT EXCEL
  // =========================================================

  exportExcel(): void {

    console.log(
      'EXPORT TENDER MAPPING DATA =>',
      this.dummyTenderData
    );

    /*
    Future:
    this.apiCommonService.exportToExcel(
      this.dummyTenderData,
      'Tender Mapping Report'
    );
    */

  }

}