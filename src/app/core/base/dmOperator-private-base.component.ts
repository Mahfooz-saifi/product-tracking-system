// core/base/base.component.ts

import { inject, Directive } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import {  dmOperatorService } from '../services/dmOperator.service';

import { ApiCommonService } from '../services/api-common.service';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import Swal from 'sweetalert2';
import { SwalCommonService } from '../services/swal-common.service';
import { CommonServiceService } from '../services/common-service.service';

@Directive()
//abstract so that child can inherit the class 
//base class cannot directly initilised
export abstract class dmOperatorPrivate {

  protected swalService = inject(SwalCommonService) 
  protected dmOperatorService = inject(dmOperatorService);
  protected apiCommonService = inject(ApiCommonService);

  protected complaintDocumentsUrl = environment.complaintDocumentUrl;
  protected fb = inject(FormBuilder);


  protected toastr = inject(ToastrService);


  protected router = inject(Router);

  protected Swal = Swal;

  
    
    protected commonServiceService = inject(CommonServiceService);


}






