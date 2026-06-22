import { ChefHat } from "lucide-react";

export function MenuHeader() {
  return (
    <header className="border-b bg-background sticky top-0 z-10 backdrop-blur-sm bg-background/95">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3">
          <ChefHat className="size-8 text-primary" />
          <div className="text-center">
            <h1 className="text-3xl font-serif">La Bella Cucina</h1>
            <p className="text-sm text-muted-foreground mt-1">Authentic Italian Cuisine</p>
          </div>
        </div>
      </div>
    </header>
  );
}
