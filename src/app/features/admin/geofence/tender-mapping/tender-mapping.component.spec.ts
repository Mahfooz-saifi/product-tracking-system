import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TenderMappingComponent } from './tender-mapping.component';

describe('TenderMappingComponent', () => {
  let component: TenderMappingComponent;
  let fixture: ComponentFixture<TenderMappingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderMappingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TenderMappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
