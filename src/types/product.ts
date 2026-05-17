export type Product = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  origin?: string;
  description?: string;
  status?: string;
  discountPercent?: number;
  stock?: number;
  rating?: number;
  isBestSeller?: boolean;
  category?: string;
  isOnSale?: boolean;
  isNewArrival?: boolean;
  isOrganic?: boolean;
};
