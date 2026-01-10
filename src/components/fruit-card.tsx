'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import type { Fruit } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { useAppContext } from '@/context/app-context';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface FruitCardProps {
  fruit: Fruit;
}

export function FruitCard({ fruit }: FruitCardProps) {
  const { addToCart } = useAppContext();
  const fruitImage = PlaceHolderImages.find((p) => p.id === fruit.imageId);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    addToCart(fruit);
  };

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/fruits/${fruit.id}`} className="block">
          <div className="relative aspect-video">
            {fruitImage ? (
                <Image
                    src={fruitImage.imageUrl}
                    alt={fruit.name}
                    data-ai-hint={fruitImage.imageHint}
                    fill
                    className="object-cover"
                />
            ) : (
                <div className="h-full w-full bg-secondary" />
            )}
            <Badge className="absolute top-3 right-3" variant={fruit.category === 'organic' ? 'default' : 'secondary'}>{fruit.category}</Badge>
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Link href={`/fruits/${fruit.id}`} className="block">
          <CardTitle className="text-xl font-headline tracking-tight mb-1">{fruit.name}</CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span>{fruit.rating}</span>
            </div>
            <span>({fruit.reviews} reviews)</span>
          </div>
          <CardDescription className="line-clamp-2 text-base">{fruit.description}</CardDescription>
        </Link>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <p className="text-lg font-bold font-headline">{formatPrice(fruit.price, fruit.unit)}</p>
        <Button onClick={handleAddToCart} variant="outline">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
