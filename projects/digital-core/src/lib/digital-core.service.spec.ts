import { TestBed } from '@angular/core/testing';

import { DigitalCoreService } from './digital-core.service';

describe('DigitalCoreService', () => {
  let service: DigitalCoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DigitalCoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
