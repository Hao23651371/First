export type Product = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  rating?: number;
  isBestSeller?: boolean;
  category?: 'tropical' | 'citrus' | 'berries' | 'melon' | 'imported';
  isOnSale?: boolean;
  isNewArrival?: boolean;
  isOrganic?: boolean;
};