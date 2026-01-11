'use client';

import { useState } from 'react';
import { getFruitRecommendations, FruitRecommendationsInput } from '@/ai/flows/intelligent-fruit-recommendations';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

// Mock data to simulate a user's past orders
const mockOrderHistory = "5 Apples, 10 Bananas, 3 Oranges, 2 packs of Strawberries, 1 Pineapple";

// This component will only be rendered if the API key is available.
const isApiKeyAvailable = !!process.env.NEXT_PUBLIC_GEMINI_API_KEY;

export function FruitRecommendations() {
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async () => {
    setLoading(true);
    setError(null);
    try {
      const input: FruitRecommendationsInput = { orderHistory: mockOrderHistory };
      const result = await getFruitRecommendations(input);
      setRecommendations(result.recommendations);
    } catch (e) {
      setError('Could not fetch recommendations. Please try again.');
      console.error(e);
    }
    setLoading(false);
  };

  // If the API key is not set, don't render this component.
  if (!isApiKeyAvailable) {
    return null;
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto">
        <Card className="max-w-3xl mx-auto text-center overflow-hidden">
            <CardHeader className="bg-primary/10">
                <div className="flex justify-center mb-2">
                    <Sparkles className="w-12 h-12 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl">Intelligent Recommendations</CardTitle>
                <CardDescription className="text-base">
                Based on your order history, here are some fruits you might enjoy!
                </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {recommendations ? (
              <div>
                <p className="text-lg mb-4">You might like:</p>
                <p className="text-2xl font-bold font-headline text-primary">{recommendations}</p>
              </div>
            ) : (
                <Button onClick={handleGetRecommendations} disabled={loading} size="lg">
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Analyzing...
                        </>
                    ) : (
                        'Get My Recommendations'
                    )}
                </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
