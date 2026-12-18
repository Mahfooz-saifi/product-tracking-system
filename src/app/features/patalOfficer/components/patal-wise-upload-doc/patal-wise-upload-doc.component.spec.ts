import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatalWiseUploadDocComponent } from './patal-wise-upload-doc.component';

describe('PatalWiseUploadDocComponent', () => {
  let component: PatalWiseUploadDocComponent;
  let fixture: ComponentFixture<PatalWiseUploadDocComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatalWiseUploadDocComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatalWiseUploadDocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
