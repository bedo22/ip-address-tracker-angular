import { Component, OnDestroy, OnInit, inject } from '@angular/core';

import { InfoCard } from './info-card/info-card';
import { IpLookup } from './ip-lookup';
import { IpMap } from './ip-map/ip-map';
import { SearchForm } from './search-form/search-form';

@Component({
  imports: [SearchForm, InfoCard, IpMap],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit, OnDestroy {
  private readonly lookup = inject(IpLookup);
  private readonly initialLoad = new AbortController();

  ngOnInit(): void {
    void this.lookup.loadVisitorIp(this.initialLoad.signal);
  }

  ngOnDestroy(): void {
    this.initialLoad.abort();
  }
}
