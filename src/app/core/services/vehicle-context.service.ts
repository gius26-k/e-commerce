import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { Vehicle } from '../models/catalog.models';

const STORAGE_KEY = 'ricambi-pesanti-vehicle';

@Injectable({ providedIn: 'root' })
export class VehicleContextService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly vehicleState = signal<Vehicle | null>(this.restoreVehicle());

  readonly vehicle = this.vehicleState.asReadonly();
  readonly hasVehicle = computed(() => this.vehicleState() !== null);

  setVehicle(vehicle: Vehicle): void {
    this.vehicleState.set(vehicle);
    if (isPlatformBrowser(this.platformId)) {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicle));
    }
  }

  clearVehicle(): void {
    this.vehicleState.set(null);
    if (isPlatformBrowser(this.platformId)) {
      this.document.defaultView?.localStorage.removeItem(STORAGE_KEY);
    }
  }

  private restoreVehicle(): Vehicle | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const savedVehicle = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);
    if (!savedVehicle) {
      return null;
    }

    try {
      return JSON.parse(savedVehicle) as Vehicle;
    } catch (error) {
      this.document.defaultView?.localStorage.removeItem(STORAGE_KEY);
      console.error('Impossibile leggere il veicolo salvato.', error);
      return null;
    }
  }
}
