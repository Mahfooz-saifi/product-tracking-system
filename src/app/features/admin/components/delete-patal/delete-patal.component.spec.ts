import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletePatalComponent } from './delete-patal.component';

describe('DeletePatalComponent', () => {
  let component: DeletePatalComponent;
  let fixture: ComponentFixture<DeletePatalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeletePatalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeletePatalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
