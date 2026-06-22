import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  isSpecial?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
}

interface MenuItemProps {
  item: MenuItemData;
}

export function MenuItem({ item }: MenuItemProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        {item.isSpecial && (
          <Badge className="absolute top-3 right-3 bg-amber-500 hover:bg-amber-600">
            Chef's Special
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <span className="text-lg font-semibold text-primary ml-2">{item.price}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
        <div className="flex gap-2">
          {item.isVegetarian && (
            <Badge variant="outline" className="text-xs">
              🌱 Vegetarian
            </Badge>
          )}
          {item.isSpicy && (
            <Badge variant="outline" className="text-xs">
              🌶️ Spicy
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
