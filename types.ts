export interface Product {
  id: string;
  name: string;
  price: string;
  rawPrice: number;
  imageSrc: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SectionProps {
  id?: string;
}