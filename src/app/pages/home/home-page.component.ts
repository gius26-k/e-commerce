import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CatalogItem } from '../../core/models/catalog.models';
import { CATALOG_REPOSITORY } from '../../core/services/catalog.repository';
import { VehicleContextService } from '../../core/services/vehicle-context.service';
import { CategoryCardComponent } from '../../shared/category-card/category-card.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, CategoryCardComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  private readonly catalog = inject(CATALOG_REPOSITORY);
  readonly vehicleContext = inject(VehicleContextService);
  readonly categories = toSignal(this.catalog.getCategories(), { initialValue: [] });
  readonly searchResults = signal<CatalogItem[] | null>(null);
  readonly searchError = signal('');
  readonly searchLoading = signal(false);

  async searchCatalog(query: string): Promise<void> {
    const normalizedQuery = query.trim();
    if (!normalizedQuery) {
      this.searchResults.set(null);
      this.searchError.set('');
      return;
    }

    this.searchLoading.set(true);
    this.searchError.set('');
    try {
      this.searchResults.set(await firstValueFrom(this.catalog.searchByCode(normalizedQuery)));
    } catch (error) {
      console.error('Ricerca catalogo non riuscita.', error);
      this.searchError.set('Non è stato possibile completare la ricerca. Riprova tra poco.');
      this.searchResults.set(null);
    } finally {
      this.searchLoading.set(false);
    }
  }
}
