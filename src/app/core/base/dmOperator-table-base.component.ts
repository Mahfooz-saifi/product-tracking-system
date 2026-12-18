// core/base/admin-table-base.component.ts

import { Directive, inject } from '@angular/core';

import { adminPrivate } from './admin-private-base.component';

import { TableMixin } from '../mixins/reusable-common-function-table.mixin';

import { TableStateService } from '../services/reusable-tableProperty-TableState.service';

// @Directive({
//   providers: [TableStateService]
// })
// export abstract class AdminTableBaseComponent
//   extends TableMixin(adminPrivate) {

//   override table = inject(TableStateService);



// }



@Directive({
  providers: [TableStateService]
})
export abstract class dmOperatorTableBaseComponent
  extends TableMixin(adminPrivate) {}