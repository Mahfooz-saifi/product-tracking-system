import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatalWiseReportComponent } from './patal-wise-report.component';

describe('PatalWiseReportComponent', () => {
  let component: PatalWiseReportComponent;
  let fixture: ComponentFixture<PatalWiseReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatalWiseReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatalWiseReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
