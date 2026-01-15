export type Fruit = {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: 'kg' | 'dozen' | 'piece';
  stock: number;
  category: 'seasonal' | 'organic' | 'exotic';
  imageId: string;
  imageUrl: string;
  imageHint: string;
  rating: number;
  reviews: number;
};

export type Order = {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: {
    fruit: Fruit;
    quantity: number;
  }[];
  total: number;
  trackingNumber?: string;
};
