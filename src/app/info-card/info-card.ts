import { Component } from '@angular/core';

import { HlmCard } from '../ui/card/src';

@Component({
  imports: [HlmCard],
  selector: 'app-info-card',
  styleUrl: './info-card.css',
  templateUrl: './info-card.html',
})
export class InfoCard {
  // Static Figma sample values for A3; A4 binds the lookup service result instead.
  protected readonly fields = [
    { term: 'IP Address', value: '192.212.174.101' },
    { term: 'Location', value: 'Brooklyn, NY 10001' },
    { term: 'Timezone', value: 'UTC -05:00' },
    { term: 'ISP', value: 'SpaceX Starlink' },
  ];
}
