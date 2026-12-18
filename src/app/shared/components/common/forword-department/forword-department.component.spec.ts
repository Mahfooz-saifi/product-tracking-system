import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForwordDepartmentComponent } from './forword-department.component';

describe('ForwordDepartmentComponent', () => {
  let component: ForwordDepartmentComponent;
  let fixture: ComponentFixture<ForwordDepartmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForwordDepartmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForwordDepartmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
