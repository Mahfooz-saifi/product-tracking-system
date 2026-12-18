import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChainageAssignmentComponent } from './chainage-assignment.component';

describe('ChainageAssignmentComponent', () => {
  let component: ChainageAssignmentComponent;
  let fixture: ComponentFixture<ChainageAssignmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChainageAssignmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChainageAssignmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
