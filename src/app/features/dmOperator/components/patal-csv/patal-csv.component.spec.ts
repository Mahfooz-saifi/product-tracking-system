import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatalCsvComponent } from './patal-csv.component';

describe('PatalCsvComponent', () => {
  let component: PatalCsvComponent;
  let fixture: ComponentFixture<PatalCsvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatalCsvComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatalCsvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
