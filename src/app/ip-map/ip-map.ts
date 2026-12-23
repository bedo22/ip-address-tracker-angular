import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  effect,
  inject,
  type EffectRef,
} from '@angular/core';
import * as L from 'leaflet';

import { IpLookup } from '../ip-lookup';
import type { IpifyResponse } from '../../lib/ipify';

const ZOOM_RESULT = 13;
const ZOOM_MIN = 2;
const ZOOM_MAX = 19;

@Component({
  imports: [],
  selector: 'app-ip-map',
  templateUrl: './ip-map.html',
  host: { class: 'flex min-h-0 flex-1 flex-col' },
})
export class IpMap implements AfterViewInit, OnDestroy {
  @ViewChild('mapContainer') private readonly container?: ElementRef<HTMLDivElement>;

  private readonly lookup = inject(IpLookup);

  private map: L.Map | null = null;
  private marker: L.Marker | null = null;
  private lastTarget: { lat: number; lng: number } | null = null;
  private readonly syncEffect: EffectRef;

  constructor() {
    this.syncEffect = effect(() => {
      this.syncTo(this.lookup.result());
    });
  }

  ngAfterViewInit(): void {
    const container = this.container?.nativeElement;
    if (!container || this.map) return;

    const map = L.map(container, {
      zoomControl: false,
      attributionControl: true,
      minZoom: ZOOM_MIN,
      maxZoom: ZOOM_MAX,
      worldCopyJump: true,
    }).setView([20, 0], ZOOM_MIN);

    map.attributionControl.setPrefix(false);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: ZOOM_MAX,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    this.map = map;
    // Explicit replay: a result may already be present before the map existed.
    this.syncTo(this.lookup.result());
  }

  ngOnDestroy(): void {
    this.syncEffect.destroy();
    this.map?.remove();
    this.map = null;
    this.marker = null;
    this.lastTarget = null;
  }

  private syncTo(response: IpifyResponse | null): void {
    const map = this.map;
    if (!map || !response) return;

    const target = coordinatesOf(response);
    if (!target) return;

    const last = this.lastTarget;
    if (last && last.lat === target.lat && last.lng === target.lng) return;
    this.lastTarget = target;

    const latLng = L.latLng(target.lat, target.lng);
    if (!this.marker) {
      const icon = L.divIcon({
        className: '',
        html: `<img src="assets/icon-location.svg" alt="" width="46" height="56" />`,
        iconSize: [46, 56],
        iconAnchor: [23, 56],
      });
      this.marker = L.marker(latLng, { icon, keyboard: false }).addTo(map);
    } else {
      this.marker.setLatLng(latLng);
    }

    map.flyTo(latLng, ZOOM_RESULT);
  }
}

// The API response is cast without runtime validation (lib/ipify), so only
// finite numbers may reach Leaflet — mirrors the guard in React's App.tsx.
function coordinatesOf(response: IpifyResponse): { lat: number; lng: number } | null {
  const { lat, lng } = response.location ?? {};
  return typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng)
    ? { lat, lng }
    : null;
}
