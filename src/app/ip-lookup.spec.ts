import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { IpLookup } from './ip-lookup';

const sample = {
  ip: '192.212.174.101',
  location: { country: 'US', region: 'New York', city: 'Brooklyn', lat: 40.7, lng: -73.99 },
  isp: 'SpaceX Starlink',
};

describe('IpLookup', () => {
  let service: IpLookup;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IpLookup);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('loads the visitor result and clears loading', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: true, status: 200, json: async () => sample })),
    );

    await service.loadVisitorIp();

    expect(service.result()).toEqual(sample);
    expect(service.isLoading()).toBe(false);
    expect(service.lookupError()).toBeNull();
  });

  it('keeps the last result and names the 429 cause on failure', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: true, status: 200, json: async () => sample })),
    );
    await service.search('8.8.8.8');

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false, status: 429, json: async () => ({}) })),
    );
    await service.search('1.2.3');

    expect(service.result()).toEqual(sample);
    expect(service.lookupError()).toContain('Too many requests');
    expect(service.lookupError()).toContain('1.2.3');
    expect(service.isLoading()).toBe(false);
  });
});
