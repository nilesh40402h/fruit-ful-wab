import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function OrderSuccessPage() {
  return (
    <div className="container mx-auto py-24 text-center">
      <div className="flex justify-center mb-6">
        <CheckCircle2 className="h-24 w-24 text-green-500" />
      </div>
      <h1 className="font-headline text-5xl font-bold mb-4">Order Successful!</h1>
      <p className="text-muted-foreground text-lg max-w-lg mx-auto mb-8">
        Thank you for your purchase. Your fresh and juicy fruits are on their way. You'll receive a confirmation email shortly.
      </p>
      <Button asChild size="lg">
        <Link href="/fruits">Continue Shopping</Link>
      </Button>
    </div>
  );
}
