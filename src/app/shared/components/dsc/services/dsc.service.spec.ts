import { TestBed } from '@angular/core/testing';

import { DscService } from './dsc.service';

describe('DscService', () => {
  let service: DscService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DscService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
