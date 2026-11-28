export interface CatalogCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  countLabel: string;
}

export interface CatalogItem {
  id: string;
  slug: string;
  name: string;
  oemCode: string;
  categoryId: string;
  category: string;
  brand: string;
  condition: 'Nuovo Originale' | 'Aftermarket' | 'Usato / Rigenerato';
  description: string;
  price: number;
  availability: 'Disponibile' | 'Ultimi pezzi' | 'Su richiesta';
  image: string;
  images: string[];
}

export interface Vehicle {
  plate?: string;
  vin?: string;
  make?: string;
  model?: string;
  year?: number;
}
