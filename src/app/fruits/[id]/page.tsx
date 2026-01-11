'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Minus, Plus, ShoppingCart, Star } from 'lucide-react';

import { fruits } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function FruitDetailPage({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useAppContext();
  const resolvedParams = use(Promise.resolve(params));
  const fruit = fruits.find((f) => f.id === resolvedParams.id);

  if (!fruit) {
    notFound();
  }

  const fruitImage = PlaceHolderImages.find((p) => p.id === fruit.imageId);

  const handleAddToCart = () => {
    addToCart(fruit, quantity);
    setQuantity(1);
  };

  return (
    <div className="container mx-auto py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
          {fruitImage ? (
            <Image
              src={fruitImage.imageUrl}
              alt={fruit.name}
              data-ai-hint={fruitImage.imageHint}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-secondary" />
          )}
        </div>
        <div className="flex flex-col">
          <Badge className="w-fit mb-2" variant={fruit.category === 'organic' ? 'default' : 'secondary'}>{fruit.category}</Badge>
          <h1 className="font-headline text-4xl lg:text-5xl font-bold">{fruit.name}</h1>
          <div className="flex items-center gap-4 my-4">
            <div className="flex items-center gap-1 text-muted-foreground">
                <Star className="w-5 h-5 fill-accent text-accent" />
                <span className="font-bold text-lg text-foreground">{fruit.rating}</span>
                <span>({fruit.reviews} reviews)</span>
            </div>
            <Separator orientation="vertical" className="h-6" />
            <p className={`font-semibold ${fruit.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {fruit.stock > 0 ? `${fruit.stock} in stock` : 'Out of stock'}
            </p>
          </div>
          <p className="text-2xl font-bold font-headline mb-4">{formatPrice(fruit.price, fruit.unit)}</p>
          <p className="text-lg text-muted-foreground mb-8">{fruit.description}</p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-20 text-center mx-2"
                min="1"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button size="lg" onClick={handleAddToCart} disabled={fruit.stock === 0} className="flex-1">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
