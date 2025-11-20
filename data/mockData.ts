export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  restaurantId: string;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  rating: number;
  deliveryTime: string;
  image?: string;
  category: string;
  deliveryFee: number;
  minOrder: number;
  distance: string;
  cuisine: string;
  hasPromotion?: boolean;
  freeDelivery?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  coupon?: string;
  image?: string;
  backgroundColor: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Pizza', icon: '🍕', color: '#EA1D2C' },
  { id: '2', name: 'Lanches', icon: '🍔', color: '#EA1D2C' },
  { id: '3', name: 'Japonesa', icon: '🍣', color: '#EA1D2C' },
  { id: '4', name: 'Brasileira', icon: '🥘', color: '#EA1D2C' },
  { id: '5', name: 'Saudável', icon: '🥗', color: '#EA1D2C' },
  { id: '6', name: 'Bebidas', icon: '🥤', color: '#EA1D2C' },
];

export const promotions: Promotion[] = [
  {
    id: '1',
    title: '50% OFF em Pizzas',
    subtitle: 'Use o cupom PIZZA50',
    coupon: 'PIZZA50',
    backgroundColor: '#4ECDC4',
  },
  {
    id: '2',
    title: 'Peça 1, Leve 2',
    subtitle: 'Promoção Especial',
    backgroundColor: '#FFA500',
  },
];

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Cantina da Nona',
    description: 'Pizzas artesanais e massas frescas',
    rating: 4.8,
    deliveryTime: '30-45 min',
    category: 'Pizza',
    deliveryFee: 5.99,
    minOrder: 25.00,
    distance: '3.5 km',
    cuisine: 'Italiana',
  },
  {
    id: '2',
    name: 'Burger Queen',
    description: 'Hambúrgueres gourmet e batatas fritas',
    rating: 4.9,
    deliveryTime: '20-30 min',
    category: 'Lanches',
    deliveryFee: 0,
    minOrder: 20.00,
    distance: '1.2 km',
    cuisine: 'Lanches',
    hasPromotion: true,
    freeDelivery: true,
  },
  {
    id: '3',
    name: 'Sushi San',
    description: 'Sushi fresco e pratos japoneses',
    rating: 4.7,
    deliveryTime: '45-60 min',
    category: 'Japonesa',
    deliveryFee: 12.90,
    minOrder: 30.00,
    distance: '5.1 km',
    cuisine: 'Japonesa',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Pizza Margherita',
    description: 'Molho de tomate, mussarela e manjericão',
    price: 35.90,
    restaurantId: '1',
    category: 'Pizza',
  },
  {
    id: '2',
    name: 'Pizza Calabresa',
    description: 'Molho de tomate, mussarela e calabresa',
    price: 38.90,
    restaurantId: '1',
    category: 'Pizza',
  },
  {
    id: '3',
    name: 'Pizza 4 Queijos',
    description: 'Mussarela, provolone, parmesão e gorgonzola',
    price: 42.90,
    restaurantId: '1',
    category: 'Pizza',
  },
  {
    id: '4',
    name: 'Hambúrguer Clássico',
    description: 'Pão, carne, queijo, alface e tomate',
    price: 24.90,
    restaurantId: '2',
    category: 'Hambúrguer',
  },
  {
    id: '5',
    name: 'Hambúrguer Bacon',
    description: 'Pão, carne, queijo, bacon e cebola',
    price: 29.90,
    restaurantId: '2',
    category: 'Hambúrguer',
  },
  {
    id: '6',
    name: 'Hambúrguer Duplo',
    description: 'Dois hambúrgueres, queijo, bacon e molho especial',
    price: 34.90,
    restaurantId: '2',
    category: 'Hambúrguer',
  },
  {
    id: '7',
    name: 'Combinado Sushi',
    description: '10 peças de sushi variado',
    price: 45.90,
    restaurantId: '3',
    category: 'Sushi',
  },
  {
    id: '8',
    name: 'Temaki Salmão',
    description: 'Temaki de salmão fresco',
    price: 18.90,
    restaurantId: '3',
    category: 'Sushi',
  },
  {
    id: '9',
    name: 'Sashimi Premium',
    description: '12 fatias de peixe fresco',
    price: 52.90,
    restaurantId: '3',
    category: 'Sushi',
  },
  {
    id: '10',
    name: 'Cappuccino',
    description: 'Cappuccino cremoso com espuma',
    price: 8.90,
    restaurantId: '4',
    category: 'Café',
  },
  {
    id: '11',
    name: 'Brigadeiro Gourmet',
    description: 'Brigadeiro artesanal com chocolate belga',
    price: 6.90,
    restaurantId: '4',
    category: 'Café',
  },
  {
    id: '12',
    name: 'Croissant de Chocolate',
    description: 'Croissant recheado com chocolate belga',
    price: 9.90,
    restaurantId: '4',
    category: 'Café',
  },
  {
    id: '13',
    name: 'Feijoada Completa',
    description: 'Feijoada tradicional com todos os acompanhamentos',
    price: 38.90,
    restaurantId: '5',
    category: 'Brasileira',
  },
  {
    id: '14',
    name: 'Picanha na Chapa',
    description: 'Picanha grelhada com arroz, feijão e farofa',
    price: 45.90,
    restaurantId: '5',
    category: 'Brasileira',
  },
  {
    id: '15',
    name: 'Espaguete Carbonara',
    description: 'Massa com bacon, ovos e queijo parmesão',
    price: 32.90,
    restaurantId: '6',
    category: 'Massa',
  },
  {
    id: '16',
    name: 'Lasanha à Bolonhesa',
    description: 'Lasanha com molho bolonhesa e queijo',
    price: 36.90,
    restaurantId: '6',
    category: 'Massa',
  },
];

