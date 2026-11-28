import { CatalogItem } from '../models/catalog.models';
import { StaticCatalogRepository } from './catalog.repository';

describe('StaticCatalogRepository', () => {
  const repository = new StaticCatalogRepository();

  it('returns products for the selected category only', () => {
    let result: CatalogItem[] | undefined;

    repository.getProductsByCategory('motore').subscribe((products) => {
      result = products;
    });

    expect(result).toHaveLength(3);
    expect(result?.every((product) => product.categoryId === 'motore')).toBe(true);
  });

  it('finds product details by URL slug', () => {
    let result: CatalogItem | undefined;

    repository.getProductBySlug('filtro-olio-rp-84210').subscribe((product) => {
      result = product;
    });

    expect(result?.name).toContain('Filtro olio');
    expect(result?.images.length).toBeGreaterThan(1);
    expect(result?.price).toBeGreaterThan(0);
  });
});
