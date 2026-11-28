import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { CATALOG_CATEGORIES } from '../../core/data/catalog.data';
import { CatalogItem } from '../../core/models/catalog.models';
import { CATALOG_REPOSITORY } from '../../core/services/catalog.repository';
import { SeoService } from '../../core/services/seo.service';

type ProductsView = 'grid' | 'list';

@Component({
  selector: 'app-category-products-page',
  standalone: true,
  imports: [CurrencyPipe, NgClass, RouterLink],
  template: `
    @if (category(); as currentCategory) {
      <section class="bg-surface px-6 py-10 max-sm:px-4 max-sm:py-7">
        <div class="mx-auto max-w-[1080px]">
          <a class="mb-7 inline-block text-[11px] text-muted no-underline transition-colors hover:text-brand-red" routerLink="/categorie">← Tutte le categorie</a>
          <span class="block text-[10px] font-extrabold tracking-[.16em] text-brand-red">CATALOGO RICAMBI</span>
          <div class="mt-2 flex flex-wrap items-end justify-between gap-5">
            <div><h1 class="font-display text-[clamp(32px,4vw,46px)] font-bold leading-tight tracking-[-.07em]">{{ currentCategory.name }}</h1><p class="mt-2 max-w-[580px] text-sm leading-relaxed text-muted">{{ currentCategory.description }}</p></div>
            <span class="mb-1 rounded-full bg-white px-3 py-2 text-xs font-semibold text-stone-600">{{ products().length }} ricambi nel catalogo</span>
          </div>
        </div>
      </section>

      <section class="mx-auto my-9 w-[min(1080px,calc(100%-64px))] max-sm:my-6 max-sm:w-[calc(100%-32px)]">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-4">
          <p class="text-sm text-muted">Ricambi per <strong class="text-ink">{{ currentCategory.name }}</strong></p>
          <div class="inline-flex rounded-lg border border-stone-200 bg-white p-1" role="group" aria-label="Modalità di visualizzazione">
            <button type="button" class="rounded-md px-3 py-2 text-xs font-semibold transition-colors" [ngClass]="viewMode() === 'grid' ? 'bg-brand-red text-white' : 'text-stone-600 hover:bg-stone-100'" [attr.aria-pressed]="viewMode() === 'grid'" (click)="viewMode.set('grid')">
              <span aria-hidden="true">▦</span><span class="ml-1.5">Griglia</span>
            </button>
            <button type="button" class="rounded-md px-3 py-2 text-xs font-semibold transition-colors" [ngClass]="viewMode() === 'list' ? 'bg-brand-red text-white' : 'text-stone-600 hover:bg-stone-100'" [attr.aria-pressed]="viewMode() === 'list'" (click)="viewMode.set('list')">
              <span aria-hidden="true">☰</span><span class="ml-1.5">Lista</span>
            </button>
          </div>
        </div>

        @if (products().length) {
          <div class="grid gap-5" [ngClass]="viewMode() === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'">
            @for (product of products(); track product.id) {
              <article class="group overflow-hidden rounded-xl border border-stone-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none" [ngClass]="viewMode() === 'list' ? 'flex items-center gap-5 p-3 max-sm:items-start max-sm:gap-3' : ''">
                <a class="block aspect-[4/3] w-full overflow-hidden bg-surface" [ngClass]="viewMode() === 'list' ? '!aspect-auto !h-36 !w-40 shrink-0 rounded-lg max-sm:!h-24 max-sm:!w-24' : ''" [routerLink]="['/ricambi', product.slug]" [attr.aria-label]="'Dettaglio ' + product.name">
                  <img class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" [src]="product.image" [alt]="'Immagine illustrativa: ' + product.name" />
                </a>
                <div class="min-w-0 flex-1 p-4" [ngClass]="viewMode() === 'list' ? 'p-2 max-sm:p-1' : ''">
                  <div class="mb-2 flex flex-wrap items-center gap-2">
                    <span class="rounded-full px-2.5 py-1 text-[10px] font-semibold" [class]="product.availability === 'Disponibile' ? 'bg-green-50 text-green-800' : product.availability === 'Ultimi pezzi' ? 'bg-amber-50 text-amber-800' : 'bg-stone-100 text-stone-600'">{{ product.availability }}</span>
                    <span class="text-[10px] text-muted">{{ product.brand }}</span>
                  </div>
                  <a class="line-clamp-2 text-sm font-bold leading-snug text-ink no-underline transition-colors hover:text-brand-red" [routerLink]="['/ricambi', product.slug]">{{ product.name }}</a>
                  <p class="mt-2 text-[11px] text-muted">Codice: {{ product.oemCode }} · {{ product.condition }}</p>
                  <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <strong class="text-lg font-extrabold text-ink">{{ product.price | currency:'EUR':'symbol':'1.2-2':'it-IT' }}</strong>
                    <a class="inline-flex items-center gap-2 rounded-md border border-brand-red px-3 py-2 text-[11px] font-bold text-brand-red no-underline transition-all duration-200 hover:bg-brand-red hover:text-white" [routerLink]="['/ricambi', product.slug]">Dettagli <span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </article>
            }
          </div>
        } @else {
          <div class="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-6 py-12 text-center">
            <h2 class="text-lg font-bold">Nessun ricambio disponibile per questa categoria</h2>
            <p class="mt-2 text-sm text-muted">Contattaci: possiamo aiutarti a trovare quello che cerchi.</p>
            <a class="mt-4 inline-flex rounded-md bg-brand-red px-4 py-3 text-sm font-bold text-white no-underline" routerLink="/preventivo">Chiedi un preventivo</a>
          </div>
        }
      </section>
    } @else {
      <section class="mx-auto my-16 w-[min(800px,calc(100%-40px))] rounded-xl border border-stone-200 p-8 text-center">
        <h1 class="text-2xl font-bold">Categoria non trovata</h1>
        <p class="mt-2 text-muted">La categoria richiesta non è presente nel catalogo.</p>
        <a class="mt-4 inline-block text-sm font-bold text-brand-red" routerLink="/categorie">Torna alle categorie</a>
      </section>
    }
  `,
})
export class CategoryProductsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CATALOG_REPOSITORY);
  private readonly seo = inject(SeoService);
  private readonly categoryId = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly category = computed(() =>
    CATALOG_CATEGORIES.find((category) => category.id === this.categoryId().get('categoryId')),
  );
  readonly products = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) =>
        this.catalog.getProductsByCategory(params.get('categoryId') ?? ''),
      ),
    ),
    { initialValue: [] as CatalogItem[] },
  );
  readonly viewMode = signal<ProductsView>('grid');

  constructor() {
    effect(() => {
      const currentCategory = this.category();
      if (!currentCategory) {
        return;
      }

      const products = this.products();
      const description = `Ricambi ${currentCategory.name.toLocaleLowerCase('it')} per camion e mezzi pesanti. Consulta prezzi e disponibilità.`;
      this.seo.updatePage(
        `Ricambi ${currentCategory.name} | Ricambi Pesanti`,
        description,
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `Ricambi ${currentCategory.name}`,
          description,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: products.length,
            itemListElement: products.map((product, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: product.name,
              item: {
                '@type': 'Product',
                name: product.name,
                url: `/ricambi/${product.slug}`,
              },
            })),
          },
        },
      );
    });
  }
}
