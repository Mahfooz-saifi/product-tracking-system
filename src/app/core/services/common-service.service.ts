import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommonServiceService {

  // private http = inject(HttpClient);

  // private apiUrl = environment.apiUrl;

  // private getFilledKyByEEEndpoint =
  //   `${this.apiUrl}/apiCommon/getComplaintReport`;
  //   private forwardDMToDepartment =
  //   `${this.apiUrl}/Admin/forwardDMToDepartment`;

  // getKYList(payload: any): Observable<any> {

  //   return this.http.post<any>(
  //     this.getFilledKyByEEEndpoint,
  //     payload
  //   );
  // }



  // forwardToDM(payload: any): Observable<any> {

  //   return this.http.post<any>(
  //     this.getFilledKyByEEEndpoint,
  //     payload
  //   );
  // }




 getDashboardChartColors(count: number): string[] {

  const palette = [
    '#1D73E8',
    '#F57C00',
    '#43A047',
    '#673AB7',
    '#E53935',
    '#00897B',
    '#6D4C41',
    '#3949AB',
    '#00ACC1',
    '#8E24AA',
    '#7CB342',
    '#FB8C00',
    '#546E7A',
    '#D81B60',
    '#5E35B1'
  ];

  return Array.from(
    { length: count },
    (_, index) => palette[index % palette.length]
  );
}

}