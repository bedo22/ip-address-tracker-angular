import { Component, computed, inject } from '@angular/core';

import { IpLookup } from '../ip-lookup';
import { HlmCard } from '../ui/card/src';
import { toInfoFields } from '../../lib/format-info';

@Component({
  imports: [HlmCard],
  selector: 'app-info-card',
  templateUrl: './info-card.html',
})
export class InfoCard {
  private readonly lookup = inject(IpLookup);

  protected readonly fields = computed(() => toInfoFields(this.lookup.result()));
}
