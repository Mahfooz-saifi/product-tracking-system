import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiComplaintsCardComponent } from './ai-complaints-card.component';

describe('AiComplaintsCardComponent', () => {
  let component: AiComplaintsCardComponent;
  let fixture: ComponentFixture<AiComplaintsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiComplaintsCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiComplaintsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
