import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home-page.component').then((module) => module.HomePageComponent),
    data: {
      title: 'Ricambi Pesanti | Ricambi per camion e mezzi pesanti',
      description:
        'Trova ricambi affidabili per camion e mezzi pesanti. Verifica la compatibilità e richiedi assistenza ai nostri specialisti.',
    },
  },
  {
    path: 'preventivo',
    loadComponent: () =>
      import('./pages/quote/quote-page.component').then((module) => module.QuotePageComponent),
    data: {
      title: 'Richiedi un preventivo | Ricambi Pesanti',
      description:
        'Richiedi un preventivo per ricambi camion. Inserisci targa o VIN e i nostri esperti verificheranno la compatibilità.',
    },
  },
  {
    path: 'categorie',
    loadComponent: () =>
      import('./pages/info/info-page.component').then((module) => module.InfoPageComponent),
    data: {
      kind: 'categories',
      kicker: 'TROVA QUELLO CHE TI SERVE',
      title: 'Categorie ricambi',
      description:
        'Esplora i ricambi per motore, freni, trasmissione ed elettrico. Se non trovi il pezzo giusto, chiedi ai nostri esperti.',
    },
  },
  {
    path: 'categorie/:categoryId',
    loadComponent: () =>
      import('./pages/category/category-products-page.component').then(
        (module) => module.CategoryProductsPageComponent,
      ),
    data: {
      title: 'Ricambi per categoria | Ricambi Pesanti',
      description: 'Esplora disponibilità e prezzi dei ricambi per camion e mezzi pesanti.',
    },
  },
  {
    path: 'marchi',
    loadComponent: () =>
      import('./pages/info/info-page.component').then((module) => module.InfoPageComponent),
    data: {
      kind: 'brands',
      kicker: 'MARCHI CHE FANNO STRADA',
      title: 'I marchi di cui ci fidiamo',
      description:
        'Ricambi e componenti per i principali marchi di camion e mezzi pesanti: Iveco, Scania, Volvo, DAF, MAN e Mercedes-Benz.',
    },
  },
  {
    path: 'chi-siamo',
    loadComponent: () =>
      import('./pages/info/info-page.component').then((module) => module.InfoPageComponent),
    data: {
      kind: 'about',
      kicker: 'IL TUO PARTNER SU STRADA',
      title: 'Ricambi giusti. Strada libera.',
      description:
        'Siamo al fianco di chi lavora con camion e mezzi pesanti, con competenza, assistenza e ricambi selezionati.',
    },
  },
  {
    path: 'contatti',
    loadComponent: () =>
      import('./pages/info/info-page.component').then((module) => module.InfoPageComponent),
    data: {
      kind: 'contact',
      kicker: 'CI SIAMO, QUANDO SERVE',
      title: 'Parliamone.',
      description:
        'Hai bisogno di trovare un ricambio per camion? Contatta il nostro team per assistenza e verifica della compatibilità.',
    },
  },
  {
    path: 'ricambi/:slug',
    loadComponent: () =>
      import('./pages/product/product-page.component').then(
        (module) => module.ProductPageComponent,
      ),
    data: {
      title: 'Ricambio per camion | Ricambi Pesanti',
      description: 'Verifica prezzo e compatibilità di ricambi per camion e mezzi pesanti.',
    },
  },
  { path: '**', redirectTo: '' },
];
