import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto py-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Leaf className="h-5 w-5 text-primary" />
            <span className="font-bold font-headline text-xl">Fruit N Juicy</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Fruit N Juicy Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
