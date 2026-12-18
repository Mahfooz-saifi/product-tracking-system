import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatalReportComponent } from './patal-report.component';

describe('PatalReportComponent', () => {
  let component: PatalReportComponent;
  let fixture: ComponentFixture<PatalReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatalReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatalReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
