import { InjectionToken } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CATALOG_CATEGORIES, CATALOG_ITEMS } from '../data/catalog.data';
import { CatalogCategory, CatalogItem } from '../models/catalog.models';

export interface CatalogRepository {
  searchByCode(oem: string): Observable<CatalogItem[]>;
  getCategories(): Observable<CatalogCategory[]>;
  getProductsByCategory(categoryId: string): Observable<CatalogItem[]>;
  getProductBySlug(slug: string): Observable<CatalogItem | undefined>;
}

export const CATALOG_REPOSITORY = new InjectionToken<CatalogRepository>('CATALOG_REPOSITORY');

export class StaticCatalogRepository implements CatalogRepository {
  searchByCode(oem: string): Observable<CatalogItem[]> {
    const query = oem.trim().toLocaleLowerCase('it');
    const matches = CATALOG_ITEMS.filter((item) =>
      `${item.oemCode} ${item.name} ${item.category} ${item.brand}`.toLocaleLowerCase('it').includes(query),
    );
    return of(matches);
  }

  getCategories(): Observable<CatalogCategory[]> {
    return of(CATALOG_CATEGORIES);
  }

  getProductsByCategory(categoryId: string): Observable<CatalogItem[]> {
    return of(CATALOG_ITEMS.filter((item) => item.categoryId === categoryId));
  }

  getProductBySlug(slug: string): Observable<CatalogItem | undefined> {
    return of(CATALOG_ITEMS.find((item) => item.slug === slug));
  }
}
