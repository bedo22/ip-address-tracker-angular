import { Service, signal } from '@angular/core';

import type { IpifyResponse } from '../lib/ipify';

@Service()
export class IpLookup {
  private readonly resultState = signal<IpifyResponse | null>(null);
  readonly result = this.resultState.asReadonly();

  private readonly loadingState = signal(false);
  readonly isLoading = this.loadingState.asReadonly();

  private readonly errorState = signal<string | null>(null);
  readonly lookupError = this.errorState.asReadonly();

  loadVisitorIp(): void {
    // A4: initial visitor-IP lookup via lib/ipify lookup().
  }

  search(_target?: string): void {
    // A4: targeted lookup via lib/ipify lookup().
  }

  clearLookupError(): void {
    this.errorState.set(null);
  }
}
