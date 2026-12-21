import { Component, OnInit, inject } from '@angular/core';

import { InfoCard } from './info-card/info-card';
import { IpLookup } from './ip-lookup';
import { IpMap } from './ip-map/ip-map';
import { SearchForm } from './search-form/search-form';

@Component({
  imports: [SearchForm, InfoCard, IpMap],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly lookup = inject(IpLookup);

  ngOnInit(): void {
    this.lookup.loadVisitorIp();
  }
}
