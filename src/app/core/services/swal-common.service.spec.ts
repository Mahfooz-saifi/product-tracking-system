import { TestBed } from '@angular/core/testing';

import { SwalCommonService } from './swal-common.service';

describe('SwalCommonService', () => {
  let service: SwalCommonService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SwalCommonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
