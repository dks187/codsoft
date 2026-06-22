import { useState } from "react";
import { MenuHeader } from "./components/MenuHeader";
import { MenuGrid } from "./components/MenuGrid";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";
import { menuItems, categories } from "./data/menuData";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredItems = selectedCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <MenuHeader />
      
      <main className="container mx-auto px-4 py-8">
        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <div className="mb-8 flex justify-center">
            <TabsList className="inline-flex h-auto flex-wrap gap-2 bg-muted p-2 rounded-lg">
              {categories.map((category) => (
                <TabsTrigger 
                  key={category.id} 
                  value={category.id}
                  className="px-6 py-3 text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm"
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Menu Items */}
          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-2">
                  {category.label}
                </h2>
                <p className="text-muted-foreground">
                  {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
                </p>
              </div>
              <MenuGrid items={filteredItems} />
            </TabsContent>
          ))}
        </Tabs>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t text-center text-muted-foreground">
          <p className="mb-2">📍 123 Culinary Street, Food District, NY 10001</p>
          <p className="mb-2">📞 (555) 123-4567 | 📧 info@labellacucina.com</p>
          <p className="text-sm mt-4">Open Daily: 11:00 AM - 10:00 PM</p>
        </footer>
      </main>
    </div>
  );
}
