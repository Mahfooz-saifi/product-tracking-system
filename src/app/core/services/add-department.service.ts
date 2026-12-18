import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AddDepartmentService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  // ADD DEPARTMENT (POST)
  addDepartment(payload: any) {
    return this.http.post(
      `${this.apiUrl}/Admin/addDepartment`,
      payload
    );
  }

  // GET ALL DEPARTMENTS
getDepartments(filter: any) {

  const params = {
    procedureNo: filter.procedureNo,
    // zoneId: filter.zoneId,
    // districtId: filter.districtId,
    // assemblyId: filter.assemblyId,
    FilterNo: filter.FilterNo
  };

  return this.http.get(
    `${this.apiUrl}/apiCommon/getFilterForAllRole`,
    { params }
  );
}


// forword complaints to department

forwardComplaints(payload: any) {

  return this.http.post(

    `${this.apiUrl}/forwardComplaints`,

    payload

  );

}
}