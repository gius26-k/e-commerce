import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogCategory } from '../../core/models/catalog.models';

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a class="group block min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-white text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgb(34_28_23_/_9%)] motion-reduce:transition-none" [routerLink]="['/categorie', category().id]">
      <div class="relative h-[156px] bg-cover bg-center transition-transform duration-500 group-hover:scale-105 max-sm:h-[126px]" [style.background-image]="'url(' + category().image + ')'">
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40"></div>
        <span class="absolute bottom-3 left-3.5 z-10 rounded-full border border-white/30 bg-black/25 px-2.5 py-1.5 text-[9px] text-white backdrop-blur-md">{{ category().countLabel }}</span>
        <span class="absolute top-3 right-3 z-10 grid size-[31px] place-items-center rounded-full bg-white/90 text-[15px] text-ink transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">↗</span>
      </div>
      <div class="p-[17px] pb-[18px] max-sm:p-3.5">
        <h3 class="m-0 text-[15px] font-bold tracking-tight">{{ category().name }}</h3>
        <p class="my-2 min-h-[34px] text-[10px] leading-relaxed text-muted max-sm:text-[9px]">{{ category().description }}</p>
        <span class="text-[10px] font-bold text-brand-red">Esplora ricambi <span aria-hidden="true" class="pl-1">→</span></span>
      </div>
    </a>
  `,
})
export class CategoryCardComponent {
  readonly category = input.required<CatalogCategory>();
}
