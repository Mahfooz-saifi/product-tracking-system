import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterDscComponent } from './register-dsc.component';

describe('RegisterDscComponent', () => {
  let component: RegisterDscComponent;
  let fixture: ComponentFixture<RegisterDscComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterDscComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterDscComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
