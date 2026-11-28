import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CATALOG_REPOSITORY } from '../../core/services/catalog.repository';
import { CategoryCardComponent } from '../../shared/category-card/category-card.component';

interface InfoPageData {
  kind: 'categories' | 'brands' | 'about' | 'contact';
  title: string;
  kicker: string;
  description: string;
}

@Component({
  selector: 'app-info-page',
  standalone: true,
  imports: [RouterLink, CategoryCardComponent],
  template: `
    <section class="bg-surface px-6 py-11 max-sm:px-[18px] max-sm:py-7">
      <div class="mx-auto w-full max-w-[1030px]">
        <a routerLink="/" class="mb-8 inline-block text-[10px] text-muted no-underline transition-colors hover:text-brand-red">← Torna alla home</a>
        <span class="block text-[9px] font-extrabold tracking-[.16em] text-brand-red">{{ page().kicker }}</span>
        <h1 class="my-3 font-display text-[clamp(32px,4vw,46px)] font-bold leading-tight tracking-[-.07em]">{{ page().title }}</h1>
        <p class="m-0 max-w-[570px] text-xs leading-[1.8] text-muted">{{ page().description }}</p>
      </div>
    </section>

    @if (page().kind === 'categories') {
      <section class="mx-auto mt-[45px] w-[min(1030px,calc(100%-64px))] max-[760px]:mt-[30px] max-[760px]:w-[calc(100%-40px)] max-sm:w-[calc(100%-32px)]">
        <div class="grid grid-cols-4 gap-3.5 max-[760px]:grid-cols-2 max-sm:grid-cols-1">
          @for (category of categories(); track category.id) { <app-category-card [category]="category" /> }
        </div>
      </section>
    } @else if (page().kind === 'brands') {
      <section class="mx-auto mt-[45px] w-[min(1030px,calc(100%-64px))] max-[760px]:mt-[30px] max-[760px]:w-[calc(100%-40px)] max-sm:w-[calc(100%-32px)]">
        <div class="grid grid-cols-3 gap-[13px] max-[760px]:grid-cols-2 max-sm:grid-cols-1">
          @for (brand of brands; track brand.name) {
            <article class="flex items-start gap-4 rounded-lg border border-stone-200 p-[22px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
              <span class="grid size-[43px] shrink-0 place-items-center rounded-lg bg-[#f8eeec] text-[10px] font-extrabold text-brand-red">{{ brand.mark }}</span>
              <div><h2 class="mb-2 text-[13px] font-bold tracking-tight">{{ brand.name }}</h2><p class="m-0 text-[10px] leading-relaxed text-muted">{{ brand.description }}</p></div>
            </article>
          }
        </div>
        <div class="mt-6 flex items-center justify-between gap-5 rounded-lg bg-surface px-[22px] py-5 max-sm:flex-col max-sm:items-start">
          <p class="m-0 text-[11px] font-semibold">Non sai quale ricambio è compatibile con il tuo veicolo?</p><a class="text-[10px] font-bold text-brand-red no-underline" routerLink="/preventivo">Chiedi a un esperto <span aria-hidden="true">→</span></a>
        </div>
      </section>
    } @else if (page().kind === 'about') {
      <section class="mx-auto mt-[45px] grid w-[min(1030px,calc(100%-64px))] grid-cols-2 items-center gap-[50px] max-[760px]:mt-[30px] max-[760px]:w-[calc(100%-40px)] max-[760px]:gap-[25px] max-sm:w-[calc(100%-32px)] max-sm:grid-cols-1">
        <div class="grid min-h-[310px] place-items-center rounded-xl bg-gradient-to-br from-[#302a27] to-[#7d332c] text-center font-display text-[40px] font-extrabold leading-none tracking-[-.08em] text-white/90 max-sm:min-h-[210px]">SEMPRE<br />IN STRADA</div>
        <div><span class="text-[9px] font-extrabold tracking-[.16em] text-brand-red">IL NOSTRO MODO DI LAVORARE</span><h2 class="my-3 font-display text-[28px] font-bold tracking-[-.06em]">Un ricambio giusto fa la differenza.</h2><p class="text-[11px] leading-[1.85] text-muted">Sappiamo che quando un mezzo si ferma, si ferma anche il tuo lavoro. Per questo mettiamo al centro le persone, la conoscenza dei ricambi e la verifica della compatibilità.</p><p class="text-[11px] leading-[1.85] text-muted">Ascoltiamo le tue esigenze, ti aiutiamo a identificare il pezzo e ti proponiamo la soluzione più adatta: originale, aftermarket o rigenerata.</p><a class="mt-2 inline-block text-[10px] font-bold text-brand-red no-underline transition-transform hover:translate-x-1" routerLink="/preventivo">Raccontaci di cosa hai bisogno <span aria-hidden="true">→</span></a></div>
      </section>
    } @else {
      <section class="mx-auto mt-[45px] grid w-[min(1030px,calc(100%-64px))] grid-cols-2 gap-4 max-[760px]:mt-[30px] max-[760px]:w-[calc(100%-40px)] max-sm:w-[calc(100%-32px)] max-sm:grid-cols-1">
        <article class="rounded-lg border border-stone-200 p-[25px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"><span class="mb-[18px] grid size-[37px] place-items-center rounded-lg bg-[#f8eeec] text-base text-brand-red">☎</span><h2 class="mb-2 text-[15px] font-bold">Parla con un esperto</h2><p class="my-2 text-[11px] leading-relaxed text-muted">Per trovare un ricambio, verificare la compatibilità o ricevere assistenza, inviaci i dati del tuo veicolo.</p><a class="mt-1 inline-block text-[10px] font-bold text-brand-red no-underline" routerLink="/preventivo">Richiedi un preventivo <span aria-hidden="true">→</span></a></article>
        <article class="rounded-lg border border-stone-200 p-[25px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"><span class="mb-[18px] grid size-[37px] place-items-center rounded-lg bg-[#f8eeec] text-base text-brand-red">◷</span><h2 class="mb-2 text-[15px] font-bold">Quando ci trovi</h2><p class="my-2 text-[11px] leading-relaxed text-muted">Lunedì – Venerdì<br />8:30 – 18:00</p><p class="my-2 text-[11px] leading-relaxed text-muted">Ti ricontatteremo appena possibile.</p></article>
      </section>
    }
  `,
})
export class InfoPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalog = inject(CATALOG_REPOSITORY);
  readonly page = toSignal(this.route.data, {
    initialValue: this.route.snapshot.data as InfoPageData,
  });
  readonly categories = toSignal(this.catalog.getCategories(), { initialValue: [] });
  readonly brands = [
    { name: 'Iveco', mark: 'IVECO', description: 'Ricambi per veicoli commerciali e pesanti.' },
    { name: 'Scania', mark: 'SCANIA', description: 'Componenti per una lunga vita su strada.' },
    { name: 'Volvo Trucks', mark: 'VOLVO', description: 'Ricambi per camion e mezzi Volvo.' },
    { name: 'DAF', mark: 'DAF', description: 'Soluzioni per la gamma DAF.' },
    { name: 'MAN', mark: 'MAN', description: 'Ricambi per mezzi pesanti MAN.' },
    { name: 'Mercedes-Benz', mark: 'MB', description: 'Componenti per veicoli industriali.' },
  ];
}
