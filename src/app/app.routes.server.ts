import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'chi-siamo',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'contatti',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'categorie',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'marchi',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'categorie/:categoryId',
    renderMode: RenderMode.Server
  },
  {
    path: 'preventivo',
    renderMode: RenderMode.Client
  },
  {
    path: 'ricambi/:slug',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  },
];
