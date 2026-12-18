// core/base/base.component.ts

import { inject, Directive } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { AdminService } from '../services/admin.service';

import { ApiCommonService } from '../services/api-common.service';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { ActivatedRoute } from '@angular/router';


import Swal from 'sweetalert2';
import { SwalCommonService } from '../services/swal-common.service';
import { patalOfficerService } from '../services/patalOfficer.service';
import { CommonServiceService } from '../services/common-service.service';

@Directive()
//abstract so that child can inherit the class 
//base class cannot directly initilised
export abstract class patalOfficerPrivate {
 protected swalService = inject(SwalCommonService) 
  protected patalOfficerService = inject(patalOfficerService);
  protected apiCommonService = inject(ApiCommonService);

  protected complaintDocumentsUrl = environment.complaintDocumentUrl;

  protected fb = inject(FormBuilder);


  protected toastr = inject(ToastrService);


  protected router = inject(Router);

protected route = inject(ActivatedRoute);
protected Swal = Swal;



  
  protected commonServiceService = inject(CommonServiceService);



}






