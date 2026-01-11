'use client';

import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Cart } from '@/components/cart';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center space-x-2">
          <Leaf className="h-7 w-7 text-primary" />
          <span className="font-bold font-headline text-3xl text-primary-foreground bg-primary px-2 py-1 rounded-md">Fresh & Juicy</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-base font-medium">
          <Link href="/fruits" className="transition-colors hover:text-primary">
            Fruits
          </Link>
          <Link href="/orders" className="transition-colors hover:text-primary">
            My Orders
          </Link>
          <Link href="/checkout" className="transition-colors hover:text-primary">
            Checkout
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Cart />
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
