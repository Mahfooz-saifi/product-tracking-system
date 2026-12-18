import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonFileUplaodAlltypeComponent } from './common-file-uplaod-alltype.component';

describe('CommonFileUplaodAlltypeComponent', () => {
  let component: CommonFileUplaodAlltypeComponent;
  let fixture: ComponentFixture<CommonFileUplaodAlltypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonFileUplaodAlltypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonFileUplaodAlltypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
