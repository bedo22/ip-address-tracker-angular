import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';

import { HlmButton } from '../ui/button/src';
import { HlmInput } from '../ui/input/src';
import { IpLookup } from '../ip-lookup';
import { parseSearchInput } from '../../lib/search-input';

@Component({
  imports: [HlmInput, HlmButton],
  selector: 'app-search-form',
  templateUrl: './search-form.html',
})
export class SearchForm implements OnInit, OnDestroy {
  @ViewChild('queryInput') private readonly queryInput?: ElementRef<HTMLInputElement>;

  private readonly lookup = inject(IpLookup);
  private placeholderQuery: MediaQueryList | null = null;
  private readonly onPlaceholderChange = (): void => {
    this.shortPlaceholder.set(this.placeholderQuery?.matches ?? false);
  };

  protected readonly shortPlaceholder = signal(false);
  protected readonly draft = signal('');
  protected readonly validationError = signal<string | null>(null);
  protected readonly isLoading = this.lookup.isLoading;
  protected readonly visibleError = computed(
    () => this.validationError() ?? this.lookup.lookupError(),
  );

  ngOnInit(): void {
    this.placeholderQuery = window.matchMedia('(max-width: 399px)');
    this.onPlaceholderChange();
    this.placeholderQuery.addEventListener('change', this.onPlaceholderChange);
  }

  ngOnDestroy(): void {
    this.placeholderQuery?.removeEventListener('change', this.onPlaceholderChange);
  }

  onInput(value: string): void {
    this.draft.set(value);
    if (this.validationError()) {
      const parsed = parseSearchInput(value);
      this.validationError.set(parsed.ok ? null : parsed.message);
    }
  }

  onBlur(value: string): void {
    if (value.trim() === '') return;
    this.showValidation(parseSearchInput(value));
  }

  onSubmit(): void {
    const parsed = parseSearchInput(this.draft());
    if (!parsed.ok) {
      this.showValidation(parsed);
      this.queryInput?.nativeElement.focus();
      return;
    }
    this.validationError.set(null);
    this.lookup.search(parsed.target);
  }

  private showValidation(parsed: ReturnType<typeof parseSearchInput>): void {
    const message = parsed.ok ? null : parsed.message;
    this.validationError.set(message);
    if (message) this.lookup.clearLookupError();
  }
}
