import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpadatePatalResolutionFileComponent } from './upadate-patal-resolution-file.component';

describe('UpadatePatalResolutionFileComponent', () => {
  let component: UpadatePatalResolutionFileComponent;
  let fixture: ComponentFixture<UpadatePatalResolutionFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpadatePatalResolutionFileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpadatePatalResolutionFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
