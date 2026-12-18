// core/base/admin-table-base.component.ts

import { Directive, inject } from '@angular/core';

import { TableMixin } from '../mixins/reusable-common-function-table.mixin';

import { TableStateService } from '../services/reusable-tableProperty-TableState.service';
import { patalOfficerPrivate } from './patalOfficer-private-base.component';





@Directive({
  providers: [TableStateService]
})
export abstract class patalOfficerTableBaseComponent
  extends TableMixin(patalOfficerPrivate) {}