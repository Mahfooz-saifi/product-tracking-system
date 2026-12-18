import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignedPatalComponent } from './assigned-patal.component';

describe('AssignedPatalComponent', () => {
  let component: AssignedPatalComponent;
  let fixture: ComponentFixture<AssignedPatalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignedPatalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignedPatalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
