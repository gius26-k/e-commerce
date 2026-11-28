import { CurrencyPipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { CatalogItem } from '../../core/models/catalog.models';
import { CATALOG_REPOSITORY } from '../../core/services/catalog.repository';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    @if (product(); as item) {
      <section class="mx-auto my-10 w-[min(1080px,calc(100%-64px))] max-sm:my-6 max-sm:w-[calc(100%-32px)]">
        <a [routerLink]="['/categorie', item.categoryId]" class="mb-7 inline-block text-[11px] text-muted no-underline transition-colors hover:text-brand-red">← Torna a {{ item.category }}</a>
        <div class="grid grid-cols-2 items-start gap-10 max-[760px]:grid-cols-1 max-[760px]:gap-7">
          <div>
            <div class="group relative aspect-[4/3] overflow-hidden rounded-xl border border-stone-200 bg-surface">
              <img class="h-full w-full object-cover transition-opacity duration-300" [src]="item.images[imageIndex()]" [alt]="'Immagine illustrativa ' + (imageIndex() + 1) + ': ' + item.name" />
              <span class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-medium text-stone-600 backdrop-blur">Immagine illustrativa</span>
              @if (item.images.length > 1) {
                <button class="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-ink shadow transition-all hover:scale-105 hover:bg-white" type="button" aria-label="Foto precedente" (click)="showPreviousImage(item)">‹</button>
                <button class="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-ink shadow transition-all hover:scale-105 hover:bg-white" type="button" aria-label="Foto successiva" (click)="showNextImage(item)">›</button>
                <span class="absolute top-3 right-3 rounded-full bg-black/55 px-3 py-1.5 text-[10px] font-semibold text-white">{{ imageIndex() + 1 }} / {{ item.images.length }}</span>
              }
            </div>
            <div class="mt-3 grid grid-cols-3 gap-3">
              @for (image of item.images; track image; let index = $index) {
                <button class="aspect-[4/3] overflow-hidden rounded-lg border-2 bg-surface transition-all duration-200 hover:border-brand-red" [class.border-brand-red]="imageIndex() === index" [class.border-stone-200]="imageIndex() !== index" type="button" [attr.aria-label]="'Mostra foto ' + (index + 1)" [attr.aria-pressed]="imageIndex() === index" (click)="imageIndex.set(index)">
                  <img class="h-full w-full object-cover" [src]="image" [alt]="'Anteprima ' + (index + 1)" />
                </button>
              }
            </div>
          </div>

          <div class="pt-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-stone-100 px-3 py-1.5 text-[10px] font-semibold text-stone-600">{{ item.category }}</span>
              <span class="rounded-full px-3 py-1.5 text-[10px] font-semibold" [class]="availabilityClass(item.availability)">{{ item.availability }}</span>
            </div>
            <p class="mt-5 text-[10px] font-extrabold tracking-[.14em] text-brand-red">{{ item.brand }} · {{ item.condition }}</p>
            <h1 class="mt-2 font-display text-[clamp(30px,4vw,44px)] font-bold leading-tight tracking-[-.065em]">{{ item.name }}</h1>
            <p class="mt-3 text-xs text-muted">Codice ricambio: <strong class="text-ink">{{ item.oemCode }}</strong></p>
            <p class="mt-6 text-sm leading-[1.8] text-stone-600">{{ item.description }}</p>
            <div class="my-6 border-t border-stone-200"></div>
            <div class="flex flex-wrap items-end justify-between gap-3">
              <div><span class="block text-[11px] text-muted">Prezzo indicativo</span><strong class="mt-1 block text-3xl font-extrabold tracking-tight text-ink">{{ item.price | currency:'EUR':'symbol':'1.2-2':'it-IT' }}</strong></div>
              <span class="text-[10px] text-muted">IVA inclusa · disponibilità da confermare</span>
            </div>
            <div class="mt-6 grid gap-3">
              <a class="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-red px-5 text-sm font-bold text-white no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark" [routerLink]="['/preventivo']" [queryParams]="{ ricambio: item.name }">
                Chiedi informazioni <span aria-hidden="true">→</span>
              </a>
              <a class="flex min-h-11 items-center justify-center rounded-lg border border-stone-300 px-5 text-xs font-bold text-ink no-underline transition-colors hover:border-brand-red hover:text-brand-red" routerLink="/contatti">Contatti rapidi</a>
            </div>
            <p class="mt-4 text-center text-[11px] leading-relaxed text-muted">Acquisto online non ancora disponibile. Contattaci per verificare compatibilità, prezzo e disponibilità.</p>
          </div>
        </div>
      </section>
    } @else {
      <section class="mx-auto my-16 w-[min(800px,calc(100%-40px))] rounded-xl border border-stone-200 p-8 text-center">
        <h1 class="text-2xl font-bold">Prodotto non trovato</h1>
        <p class="mt-2 text-muted">Il ricambio richiesto non è presente nel catalogo.</p>
        <a class="mt-4 inline-block text-sm font-bold text-brand-red" routerLink="/categorie">Esplora le categorie</a>
      </section>
    }
  `,
})
export class ProductPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CATALOG_REPOSITORY);
  private readonly seo = inject(SeoService);
  readonly imageIndex = signal(0);
  readonly product = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) =>
        this.catalog.getProductBySlug(params.get('slug') ?? ''),
      ),
    ),
    { initialValue: undefined },
  );

  constructor() {
    effect(() => {
      const item = this.product();
      if (!item) {
        return;
      }

      this.imageIndex.set(0);
      this.seo.updatePage(
        `${item.name} | Ricambi Pesanti`,
        `${item.description} Prezzo indicativo ${item.price.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })}.`,
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: item.name,
          description: item.description,
          image: item.images,
          sku: item.oemCode,
          brand: { '@type': 'Brand', name: item.brand },
          offers: {
            '@type': 'Offer',
            price: item.price,
            priceCurrency: 'EUR',
            availability:
              item.availability === 'Disponibile'
                ? 'https://schema.org/InStock'
                : item.availability === 'Ultimi pezzi'
                  ? 'https://schema.org/LimitedAvailability'
                  : 'https://schema.org/PreOrder',
          },
        },
      );
    });
  }

  showPreviousImage(item: CatalogItem): void {
    this.imageIndex.update((index) => (index - 1 + item.images.length) % item.images.length);
  }

  showNextImage(item: CatalogItem): void {
    this.imageIndex.update((index) => (index + 1) % item.images.length);
  }

  availabilityClass(availability: CatalogItem['availability']): string {
    switch (availability) {
      case 'Disponibile':
        return 'bg-green-50 text-green-800';
      case 'Ultimi pezzi':
        return 'bg-amber-50 text-amber-800';
      case 'Su richiesta':
        return 'bg-stone-100 text-stone-600';
    }
  }
}
