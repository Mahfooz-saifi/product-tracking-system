import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPatalComponent } from './add-patal.component';

describe('AddPatalComponent', () => {
  let component: AddPatalComponent;
  let fixture: ComponentFixture<AddPatalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddPatalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddPatalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
