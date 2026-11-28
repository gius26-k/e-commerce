import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, startWith } from 'rxjs';

interface RouteSeoData {
  title?: string;
  description?: string;
  structuredData?: Record<string, unknown>;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  watchRouteChanges(): void {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        startWith(null),
      )
      .subscribe(() => {
        const route = this.deepestRoute(this.router.routerState.snapshot.root);
        const data = route.data as RouteSeoData;
        const pageTitle = data.title ?? 'Ricambi Pesanti | Ricambi per camion e mezzi pesanti';
        const description =
          data.description ??
          'Ricambi affidabili per camion e mezzi pesanti. Trova il pezzo giusto con l’aiuto dei nostri specialisti.';

        this.title.setTitle(pageTitle);
        this.meta.updateTag({ name: 'description', content: description });
        this.meta.updateTag({ property: 'og:title', content: pageTitle });
        this.meta.updateTag({ property: 'og:description', content: description });
        this.updateStructuredData(
          data.structuredData ?? {
            '@context': 'https://schema.org',
            '@type': 'AutoPartsStore',
            name: 'Ricambi Pesanti',
            description,
            url: this.document.location?.origin ?? '',
            areaServed: 'IT',
          },
        );
      });
  }

  updatePage(title: string, description: string, structuredData: Record<string, unknown>): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.updateStructuredData(structuredData);
  }

  private deepestRoute(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    return route.firstChild ? this.deepestRoute(route.firstChild) : route;
  }

  private updateStructuredData(data: Record<string, unknown>): void {
    let script = this.document.getElementById('structured-data') as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'structured-data';
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
