"use client";

import { MouseEvent } from 'react';
import { ProductCard } from './ProductCard';
import { useAppStore } from '@/store/store';

type Props = {
  id: string;
  name: string;
  price: number;
  image?: string;
  unit?: string;
  description?: string;
  benefitText?: string;
  originalPrice?: number;
  badgeText?: string;
  saleText?: string;
  highlightAsPromotion?: boolean;
  compact?: boolean;
};

export default function ProductCardClient(props: Props) {
  const addSanPhamItem = useAppStore((s: any) => s.addSanPhamItem);

  const handleAdd = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    addSanPhamItem({
      id: props.id,
      name: props.name,
      price: props.price,
      image: props.image ?? '',
      quantity: 1,
      unit: props.unit ?? 'kg',
    });
  };

  return (
    <ProductCard
      name={props.name}
      price={props.price}
      image={props.image ?? ''}
      unit={props.unit}
      description={props.description}
      benefitText={props.benefitText}
      originalPrice={props.originalPrice}
      badgeText={props.badgeText}
      saleText={props.saleText}
      highlightAsPromotion={props.highlightAsPromotion}
      compact={props.compact}
      showCartIcon
      onAddToCart={handleAdd}
    />
  );
}
