import {
  Component,
  signal,
  computed,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule
} from '@angular/forms';

import { AdminTableBaseComponent } from '../../../../core/base/admin-table-base.component';

import { CommonReusableTableComponent } from '../../../../shared/components/common/common-reusable-table/common-reusable-table.component';

import { TableColumn } from '../../../../shared/components/common/common-reusable-table/reusable-table-columnTable';


@Component({
  selector: 'app-chainage-assignment',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    CommonReusableTableComponent
  ],

  templateUrl: './chainage-assignment.component.html',

  styleUrl: './chainage-assignment.component.css'
})
export class ChainageAssignmentComponent
  extends AdminTableBaseComponent  implements OnInit {

dummyData:any
  ngOnInit(): void {

  this.dummyData = signal<any[]>([
  {
    roadCode: 'RC-AG-001',
    fromChainage: 0.000,
    toChainage: 2.500,
    distance: 2.500,
    aeName: 'A.K. Sharma',
    jeName: 'Ravi Kumar',
    status: 'Assigned'
  },
  {
    roadCode: 'RC-AG-002',
    fromChainage: 2.500,
    toChainage: 5.750,
    distance: 3.250,
    aeName: 'S.K. Verma',
    jeName: 'Amit Singh',
    status: 'Assigned'
  },
  {
    roadCode: 'RC-AG-003',
    fromChainage: 5.750,
    toChainage: 8.200,
    distance: 2.450,
    aeName: 'P.K. Gupta',
    jeName: 'Mohit Yadav',
    status: 'Pending'
  },
  {
    roadCode: 'RC-AG-004',
    fromChainage: 8.200,
    toChainage: 10.000,
    distance: 1.800,
    aeName: 'R.K. Singh',
    jeName: 'Deepak Kumar',
    status: 'Assigned'
  }
]);


 

}

  // =====================================================
  // SELECTED WORK
  // =====================================================

  selectedWork = signal<any>(null);


  // =====================================================
  // CHAINAGE
  // =====================================================

  fromChainage = signal<number>(0);

  toChainage = signal<number>(0);

  totalRoadLength = signal<number>(0);


  // =====================================================
  // OFFICERS
  // =====================================================

  selectedAE = signal<string>('');

  selectedJE = signal<string>('');


  // =====================================================
  // CALCULATED DISTANCE
  // =====================================================

  calculatedDistance = computed(() => {

    const from = Number(
      this.fromChainage()
    );

    const to = Number(
      this.toChainage()
    );

    if (
      !Number.isFinite(from) ||
      !Number.isFinite(to)
    ) {
      return 0;
    }

    if (to <= from) {
      return 0;
    }

    return Number(
      (to - from).toFixed(3)
    );

  });


  // =====================================================
  // SEGMENT START POSITION
  // =====================================================

  segmentStartPercent = computed(() => {

    const total =
      this.totalRoadLength();

    if (total <= 0) {
      return 0;
    }

    return Math.min(
      Math.max(
        (this.fromChainage() / total) * 100,
        0
      ),
      100
    );

  });


  // =====================================================
  // SEGMENT WIDTH
  // =====================================================

  segmentWidthPercent = computed(() => {

    const total =
      this.totalRoadLength();

    if (total <= 0) {
      return 0;
    }

    const distance =
      this.calculatedDistance();

    return Math.min(
      (distance / total) * 100,
      100
    );

  });


  // =====================================================
  // TABLE COLUMNS
  // =====================================================

  columns: TableColumn[] = [

    {
      key: '',
      title: 'S.No.',
      type: 'serialNo'
    },

    {
      key: 'roadCode',
      title: 'Road Code'
    },

    {
      key: 'fromChainage',
      title: 'From Cha.'
    },

    {
      key: 'toChainage',
      title: 'To Cha.'
    },

    {
      key: 'distance',
      title: 'Distance'
    },

    {
      key: 'aeName',
      title: 'Assigned AE'
    },

    {
      key: 'jeName',
      title: 'Assigned JE'
    },

    {
      key: 'status',
      title: 'Status'
    }

  ];


  // =====================================================
  // VALIDATE CHAINAGE
  // =====================================================

  validateChainage(): string | null {

    const from =
      Number(this.fromChainage());

    const to =
      Number(this.toChainage());

    const max =
      Number(this.totalRoadLength());


    if (from < 0) {

      return 'From Chainage cannot be negative.';

    }


    if (to <= from) {

      return 'To Chainage must be greater than From Chainage.';

    }


    if (max <= 0) {

      return 'Please select a valid road with road length.';

    }


    if (to > max) {

      return `Chainage cannot exceed ${max.toFixed(3)} KM.`;

    }


    if (!this.selectedAE()) {

      return 'Please select Assistant Engineer.';

    }


    if (!this.selectedJE()) {

      return 'Please select Junior Engineer.';

    }


    return null;

  }


  // =====================================================
  // SAVE ASSIGNMENT
  // =====================================================

  saveAssignment(): void {

    const validation =
      this.validateChainage();


    if (validation) {

      alert(validation);

      return;

    }


    const payload = {

      workId:
        this.selectedWork()?.workId ?? null,

      roadCode:
        this.selectedWork()?.roadCode ?? null,

      fromChainage:
        this.fromChainage(),

      toChainage:
        this.toChainage(),

      distance:
        this.calculatedDistance(),

      aeId:
        this.selectedAE(),

      jeId:
        this.selectedJE()

    };


    console.log(
      'CHAINAGE ASSIGNMENT PAYLOAD =>',
      payload
    );


    /*
      EXISTING API POST CALL

      this.apiService.post(
        'YOUR_API_URL',
        payload
      );
    */

  }


  // =====================================================
  // EXPORT
  // =====================================================

  exportExcel(): void {

    console.log(
      'EXPORT CHAINAGE DATA'
    );

  }

}