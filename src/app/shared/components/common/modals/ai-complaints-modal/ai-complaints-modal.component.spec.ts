import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiComplaintsModalComponent } from './ai-complaints-modal.component';

describe('AiComplaintsModalComponent', () => {
  let component: AiComplaintsModalComponent;
  let fixture: ComponentFixture<AiComplaintsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiComplaintsModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiComplaintsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
