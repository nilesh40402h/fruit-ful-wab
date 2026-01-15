
'use client';

import { useAppContext } from '@/context/app-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatPrice } from '@/lib/utils';
import { CheckoutForm } from '@/components/checkout-form';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CheckoutPage() {
  const { cart, getCartTotal } = useAppContext();
  const router = useRouter();

  const total = getCartTotal();

  useEffect(() => {
    if (cart.length === 0) {
      router.push('/fruits');
    }
  }, [cart, router]);

  if (cart.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold">Checkout</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Please enter your shipping details to complete your order.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-headline font-semibold mb-6">Shipping Information</h2>
          <CheckoutForm />
        </div>

        <div>
           <h2 className="text-2xl font-headline font-semibold mb-6">Order Summary</h2>
            <Card>
                <CardContent className="p-6">
                    <div className="space-y-4">
                        {cart.map(item => {
                            const fruitImage = PlaceHolderImages.find(p => p.id === item.fruit.imageId);
                            return (
                                <div key={item.fruit.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="relative h-16 w-16 overflow-hidden rounded-md">
                                          {fruitImage ? (
                                            <Image src={fruitImage.imageUrl} alt={item.fruit.name} fill className="object-cover" />
                                          ) : (
                                            <div className="h-full w-full bg-secondary"/>
                                          )}
                                        </div>
                                        <div>
                                            <p className="font-semibold">{item.fruit.name}</p>
                                            <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="font-semibold">{formatPrice(item.fruit.price * item.quantity)}</p>
                                </div>
                            )
                        })}
                    </div>
                    <Separator className="my-6" />
                    <div className="flex justify-between font-bold text-lg">
                        <p>Total</p>
                        <p>{formatPrice(total)}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
