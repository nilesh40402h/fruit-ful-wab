'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem as CartItemType } from '@/context/app-context';
import { useAppContext } from '@/context/app-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useAppContext();
  const fruitImage = PlaceHolderImages.find((p) => p.id === item.fruit.imageId);

  return (
    <div className="flex items-center gap-4">
      <div className="relative h-20 w-20 overflow-hidden rounded-md">
        {fruitImage ? (
            <Image
                src={fruitImage.imageUrl}
                alt={item.fruit.name}
                data-ai-hint={fruitImage.imageHint}
                fill
                className="object-cover"
            />
        ) : (
            <div className="h-full w-full bg-secondary" />
        )}
      </div>
      <div className="flex-1">
        <Link href={`/fruits/${item.fruit.id}`} className="font-semibold hover:underline">
          {item.fruit.name}
        </Link>
        <p className="text-sm text-muted-foreground">{formatPrice(item.fruit.price, item.fruit.unit)}</p>
        <div className="mt-2 flex items-center">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => updateQuantity(item.fruit.id, item.quantity - 1)}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            type="number"
            value={item.quantity}
            onChange={(e) => updateQuantity(item.fruit.id, parseInt(e.target.value) || 0)}
            className="h-8 w-14 text-center mx-2"
          />
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => updateQuantity(item.fruit.id, item.quantity + 1)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <p className="font-semibold">{formatPrice(item.fruit.price * item.quantity)}</p>
        <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            onClick={() => removeFromCart(item.fruit.id)}
        >
            <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
