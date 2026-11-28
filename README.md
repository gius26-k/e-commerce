# Ricambi Pesanti

Storefront Angular standalone per ricambi di camion e mezzi pesanti. Il progetto usa Angular 22, Tailwind CSS 4, Signals, Reactive Forms tipizzati e Server Routing per separare le strategie di rendering.

## Avvio

```bash
npm install
npm start
```

Il progetto richiede Node.js `^22.22.3` o una versione compatibile con Angular 22.

## Stili

Layout, breakpoint responsive, stati hover/focus e transizioni sono definiti con utility Tailwind nei template. Il tema colori e i font sono configurati in `src/styles.css`; gli stili globali personalizzati sono limitati alle impostazioni base. La configurazione PostCSS di Tailwind si trova in `.postcssrc.json`.

## Rendering e SEO

- **Prerender (SSG):** home, categorie, marchi, chi-siamo e contatti.
- **Client (CSR):** `/preventivo`, pensata per interazioni e upload.
- **Server (SSR):** `/ricambi/:slug`, predisposta per schede prodotto indicizzabili.
- `SeoService` aggiorna titolo, description, Open Graph e JSON-LD `AutoPartsStore`; le schede prodotto impostano i dati strutturati `Product`.

Le regole sono in `src/app/app.routes.server.ts`; i metadati delle pagine statiche sono definiti in `src/app/app.routes.ts`.

## Layer dati

- `CatalogRepository` espone ricerca OEM e categorie; `StaticCatalogRepository` usa i dati dimostrativi in `src/app/core/data/catalog.data.ts` e può essere sostituito con un adattatore REST/GraphQL.
- Le pagine `/categorie/:categoryId` e `/ricambi/:slug` usano prezzi e disponibilità dimostrativi, da sostituire con i dati reali del catalogo prima della pubblicazione.
- Le pagine categoria offrono vista griglia/lista; le schede prodotto mostrano una galleria illustrativa e un contatto che precompila la richiesta di preventivo. L’acquisto online non è attivo.
- `VehicleContextService` conserva il veicolo selezionato con Signals e `localStorage`.
- `CartService` fornisce lo stato Signals del carrello.
- `QuoteApiService` invia il preventivo in `FormData` a `POST /api/quotes`; implementare questo endpoint con la Serverless Function scelta prima della pubblicazione.
- Il pagamento è intenzionalmente demandato all’integrazione con il futuro backend e-commerce.

## Build e test

```bash
npm run build
npm test
```

## Pubblicazione GitHub Pages

Il workflow `.github/workflows/static.yml` pubblica il contenuto di `dist/ricambi-pesanti/browser` alla radice del sito `https://gius26-k.github.io/e-commerce/`. Per questo la build usa `/e-commerce/` come base href; i percorsi delle immagini sono relativi e quindi seguono la stessa base.
