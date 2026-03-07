export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  images?: string[];
  description?: string;
  material?: string;
  color?: string;
  badge?: string;
  badgeColor?: string;
  secondaryBadge?: string;
  secondaryBadgeColor?: string;
  action?: string; // 'Buy' or 'Notify Me'
  blend?: boolean;
  opacity?: boolean;
  soldOut?: boolean;
  stock?: number;
}
