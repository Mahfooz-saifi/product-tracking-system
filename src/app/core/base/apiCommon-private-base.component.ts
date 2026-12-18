// core/base/base.component.ts

import { inject, Directive } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';


import { ApiCommonService } from '../services/api-common.service';
import { ActivatedRoute, Router } from '@angular/router';

import { environment } from '../../../environments/environment';
import Swal from 'sweetalert2';
import { CommonServiceService } from '../services/common-service.service';

@Directive()
export abstract class apiCommonPrivate {

 
  protected apiCommonService = inject(ApiCommonService);
  protected complaintDocumentsUrl = environment.complaintDocumentUrl;
  protected fb = inject(FormBuilder);


  protected toastr = inject(ToastrService);



   protected router = inject(Router);

   protected route = inject(ActivatedRoute);
   protected Swal = Swal;

   
     
     protected commonServiceService = inject(CommonServiceService);
 

}






