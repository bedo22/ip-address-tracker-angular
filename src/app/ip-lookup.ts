import { Service, signal } from '@angular/core';

import { lookup, type IpifyResponse } from '../lib/ipify';
import { toUserErrorMessage } from '../lib/user-error';

@Service()
export class IpLookup {
  private readonly resultState = signal<IpifyResponse | null>(null);
  readonly result = this.resultState.asReadonly();

  private readonly loadingState = signal(false);
  readonly isLoading = this.loadingState.asReadonly();

  private readonly errorState = signal<string | null>(null);
  readonly lookupError = this.errorState.asReadonly();

  loadVisitorIp(signal?: AbortSignal): Promise<void> {
    return this.run(undefined, signal);
  }

  search(target?: string): Promise<void> {
    return this.run(target);
  }

  clearLookupError(): void {
    this.errorState.set(null);
  }

  private async run(target?: string, signal?: AbortSignal): Promise<void> {
    this.errorState.set(null);
    this.loadingState.set(true);
    try {
      const data = await lookup(target, signal);
      this.resultState.set(data);
    } catch (error) {
      if (signal?.aborted) return;
      this.errorState.set(
        toUserErrorMessage({ error, target, hasResult: this.resultState() !== null }),
      );
    } finally {
      if (!signal?.aborted) this.loadingState.set(false);
    }
  }
}
