import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { useCart } from '../context/CartContext';

export function Header() {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold">TechStore</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/products" className="text-sm hover:text-blue-600 transition-colors">
              All Products
            </Link>
            <Link to="/products?category=smartphones" className="text-sm hover:text-blue-600 transition-colors">
              Smartphones
            </Link>
            <Link to="/products?category=audio" className="text-sm hover:text-blue-600 transition-colors">
              Audio
            </Link>
            <Link to="/products?category=computers" className="text-sm hover:text-blue-600 transition-colors">
              Computers
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </form>

          {/* Cart Icon */}
          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge className="absolute -right-1 -top-1 h-5 min-w-5 px-1">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </Link>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </form>
            <nav className="flex flex-col space-y-3">
              <Link
                to="/"
                className="text-sm hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/products"
                className="text-sm hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                All Products
              </Link>
              <Link
                to="/products?category=smartphones"
                className="text-sm hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Smartphones
              </Link>
              <Link
                to="/products?category=audio"
                className="text-sm hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Audio
              </Link>
              <Link
                to="/products?category=computers"
                className="text-sm hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Computers
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
