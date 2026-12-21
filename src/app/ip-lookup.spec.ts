import { TestBed } from '@angular/core/testing';
import { IpLookup } from './ip-lookup';

describe('IpLookup', () => {
  let service: IpLookup;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IpLookup);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
