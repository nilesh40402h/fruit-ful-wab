'use client';

import { useState } from 'react';
import { FruitCard } from '@/components/fruit-card';
import { Button } from '@/components/ui/button';
import { fruits } from '@/lib/data';
import type { Fruit } from '@/lib/types';

const categories: Fruit['category'][] = ['seasonal', 'organic', 'exotic'];

export default function FruitsPage() {
  const [filter, setFilter] = useState<Fruit['category'] | 'all'>('all');

  const filteredFruits = filter === 'all' ? fruits : fruits.filter((f) => f.category === filter);

  return (
    <div className="container mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold">Our Fruit Selection</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Explore our wide range of fresh, delicious fruits.
        </p>
      </div>

      <div className="flex justify-center gap-2 mb-8">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? 'default' : 'outline'}
            onClick={() => setFilter(category)}
            className="capitalize"
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredFruits.map((fruit) => (
          <FruitCard key={fruit.id} fruit={fruit} />
        ))}
      </div>
    </div>
  );
}
