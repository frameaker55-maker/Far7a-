
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Protein Bowl',
    nameAr: '🥗 بروتين بول',
    price: 15,
    stars: 10,
    hasanat: 1,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    category: 'bowl',
    isHealthy: true,
    description: 'دجاج مشوي، أرز أسمر، وخضر طرية'
  },
  {
    id: '2',
    name: 'Special Sandwich',
    nameAr: '🥪 ساندويتش فرحة',
    price: 12,
    stars: 7,
    hasanat: 0,
    image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=400',
    category: 'sandwich',
    isHealthy: true,
    description: 'خبز كامل مع سلمون أو دجاج'
  },
  {
    id: '3',
    name: 'Mini Pizza',
    nameAr: '🍕 ميني بيتزا',
    price: 10,
    stars: 5,
    hasanat: 0,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    category: 'pizza',
    isHealthy: false,
    description: 'عجين رقيق، طماطم طبيعية وجبن موزاريلا'
  },
  {
    id: '4',
    name: 'Fresh Orange Juice',
    nameAr: '🍊 عصير ليمون طري',
    price: 8,
    stars: 3,
    hasanat: 1,
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400',
    category: 'drink',
    isHealthy: true,
    description: 'عصير طبيعي 100%'
  }
];

export const BADGES = [
  { id: 'b1', name: 'Mousalli', nameAr: 'مصلّي', target: 100 },
  { id: 'b2', name: 'Farih', nameAr: 'فرح', target: 200 },
  { id: 'b3', name: 'Baraka', nameAr: 'بركة', target: 500 },
  { id: 'b4', name: 'Farha Pro', nameAr: 'فرحة برو', target: 1000 }
];
