import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

// DEMO DATA. Dynamic karne ke liye getList() me:
//   return this.http.get<any[]>(`${environment.apiUrl}/${name}`);
const DUMMY: Record<string, any[]> = {
  products: [
    {code: 'PRD-001', name: 'Water Pump 1HP', batch: 'B-101', qty: 50, mode: 'Individual', status: 'Ready for Dispatch'},
    {code: 'PRD-002', name: 'LED Street Light', batch: 'B-102', qty: 200, mode: 'Batch', status: 'Dispatched'},
    {code: 'PRD-003', name: 'Solar Panel 330W', batch: 'B-103', qty: 80, mode: 'Individual', status: 'Manufactured'}
  ],
  barcodes: [
    {token: '10000001', product: 'Water Pump 1HP', serial: 'SN-00125', type: 'Code 128', status: 'Active'},
    {token: '10000002', product: 'LED Street Light', serial: 'SN-00201', type: 'Code 128', status: 'Active'},
    {token: '10000003', product: 'Solar Panel 330W', serial: 'SN-00301', type: 'Code 128', status: 'Deactivated'}
  ],
  dispatch: [
    {no: 'DSP-1001', from: 'ABC Industries', to: 'North Distributors', vehicle: 'UP32 AB 1234', date: '2026-12-20', status: 'Dispatched'},
    {no: 'DSP-1002', from: 'ABC Industries', to: 'City Wholesale', vehicle: 'UP32 CD 5678', date: '2026-12-22', status: 'Draft'}
  ],
  receipt: [
    {no: 'RCP-501', dispatch: 'DSP-1001', org: 'North Distributors', expected: 50, received: 48, damaged: 1, status: 'Partial'},
    {no: 'RCP-502', dispatch: 'DSP-0998', org: 'City Wholesale', expected: 20, received: 20, damaged: 0, status: 'Accepted'}
  ],
  transport: [
    {shipment: 'DSP-1001', pickup: 'Kanpur', drop: 'Lucknow', location: 'Unnao', status: 'In Transit'},
    {shipment: 'DSP-0998', pickup: 'Lucknow', drop: 'Varanasi', location: 'Varanasi', status: 'Delivered'}
  ],
  invoices: [
    {no: 'INV-2001', client: 'Sharma Traders', total: 25000, paid: 10000, balance: 15000, status: 'Partial'},
    {no: 'INV-2002', client: 'Gupta Stores', total: 18000, paid: 18000, balance: 0, status: 'Paid'}
  ]
};

@Injectable({ providedIn: 'root' })
export class ProductTrackingService {
  getList(name: string): Observable<any[]> {
    return of([...(DUMMY[name] ?? [])]);
  }

  // Demo: data memory me rehta hai, refresh par reset ho jayega
  notifications: string[] = [];

  add(name: string, row: any): void {
    DUMMY[name].unshift(row);
    this.notify(`New record added in ${name}`);
  }

  notify(message: string): void {
    this.notifications.unshift(`${new Date().toLocaleTimeString()} - ${message}`);
  }
}
