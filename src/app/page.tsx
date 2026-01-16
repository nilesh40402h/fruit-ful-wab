
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { fruits } from '@/lib/data';
import { FruitCard } from '@/components/fruit-card';
import { FruitRecommendations } from '@/components/fruit-recommendations';

export default function Home() {
  const featuredFruits = fruits.slice(0, 6);
  const heroImage = {
    imageUrl: "https://images.unsplash.com/photo-1594261899534-0351336e60b3?q=80&w=2070&auto=format&fit=crop",
    description: "A vibrant assortment of fresh fruits on a wooden table.",
    imageHint: "fruits"
  };

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">
            Freshness Delivered Daily
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Experience the taste of nature with our handpicked selection of seasonal, organic, and exotic fruits.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/fruits">Shop All Fruits</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl font-bold">Featured Fruits</h2>
            <p className="text-muted-foreground mt-2 text-lg">Our customers' top picks this week.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredFruits.map((fruit) => (
              <FruitCard key={fruit.id} fruit={fruit} />
            ))}
          </div>
        </div>
      </section>
      
      <FruitRecommendations />

    </div>
  );
}
