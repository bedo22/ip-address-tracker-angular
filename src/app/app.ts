import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';

import { InfoCard } from './info-card/info-card';
import { IpLookup } from './ip-lookup';
import { IpMap } from './ip-map/ip-map';
import { SearchForm } from './search-form/search-form';

// Ported from React App.tsx: below lg, a card taller than this drops into
// normal flow above the map so it never covers the pin. Hysteresis guards
// the boundary from oscillating.
const FLOW_THRESHOLD = 360;
const HYSTERESIS = 24;

@Component({
  imports: [SearchForm, InfoCard, IpMap],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('cardWrapper') private readonly cardWrapper?: ElementRef<HTMLDivElement>;

  private readonly lookup = inject(IpLookup);
  private readonly initialLoad = new AbortController();
  private observer: ResizeObserver | null = null;

  private readonly cardInFlow = signal(false);

  protected readonly headerClass = computed(
    () =>
      `header-pattern relative px-6 pt-6.5 md:pt-8 ${this.cardInFlow() ? 'pb-6 md:pb-8' : 'pb-39.25 md:pb-32'}`,
  );

  protected readonly cardWrapperClass = computed(() =>
    this.cardInFlow()
      ? 'relative z-50 mx-auto w-full max-w-277.5 px-6 py-6'
      : 'absolute inset-x-6 top-0 z-10 mx-auto -mt-32 max-w-277.5 md:-mt-20 lg:mt-0 lg:-translate-y-1/2',
  );

  ngOnInit(): void {
    void this.lookup.loadVisitorIp(this.initialLoad.signal);
  }

  ngAfterViewInit(): void {
    const wrapper = this.cardWrapper?.nativeElement;
    if (!wrapper) return;

    const update = (): void => {
      if (window.innerWidth >= 1024) {
        this.cardInFlow.set(false);
        return;
      }
      const card = wrapper.querySelector('[data-slot="card"]') ?? wrapper;
      const height = card.getBoundingClientRect().height;
      this.cardInFlow.update((current) =>
        current ? height > FLOW_THRESHOLD - HYSTERESIS : height > FLOW_THRESHOLD,
      );
    };

    update();
    if (typeof ResizeObserver !== 'undefined') {
      this.observer = new ResizeObserver(update);
      this.observer.observe(wrapper);
    }
    window.addEventListener('resize', update);
    this.onResize = update;
  }

  ngOnDestroy(): void {
    this.initialLoad.abort();
    this.observer?.disconnect();
    if (this.onResize) window.removeEventListener('resize', this.onResize);
  }

  private onResize: (() => void) | null = null;
}
