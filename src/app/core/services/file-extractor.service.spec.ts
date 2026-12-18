import { TestBed } from '@angular/core/testing';

import { FileExtractorService } from './file-extractor.service';

describe('FileExtractorService', () => {
  let service: FileExtractorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FileExtractorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
