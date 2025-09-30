import { useState } from 'react';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-morphism border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-4xl font-bold text-gradient">Delizio</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-slate-700 hover:text-orange-500 px-4 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-50">
                Beranda
              </a>
              <a href="#menu" className="text-slate-700 hover:text-orange-500 px-4 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-50">
                Menu
              </a>
              <a href="#kategori" className="text-slate-700 hover:text-orange-500 px-4 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-50">
                Kategori
              </a>
              <a href="#tentang" className="text-slate-700 hover:text-orange-500 px-4 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-50">
                Tentang
              </a>
              <a href="#kontak" className="text-slate-700 hover:text-orange-500 px-4 py-2 rounded-full font-medium transition-all duration-300 hover:bg-orange-50">
                Kontak
              </a>
            </div>
          </nav>

          {/* Search and Cart */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="hover:bg-orange-50 hover:text-orange-500 rounded-full">
              <Search className="h-5 w-5" />
            </Button>
            <Button className="btn-gradient text-white border-0 rounded-full px-6">
              Reservasi
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-morphism border-t border-white/20">
              <a href="#" className="text-gray-900 hover:text-gray-600 block px-3 py-2">
                Beranda
              </a>
              <a href="#menu" className="text-gray-900 hover:text-gray-600 block px-3 py-2">
                Menu
              </a>
              <a href="#kategori" className="text-gray-900 hover:text-gray-600 block px-3 py-2">
                Kategori
              </a>
              <a href="#tentang" className="text-gray-900 hover:text-gray-600 block px-3 py-2">
                Tentang
              </a>
              <a href="#kontak" className="text-gray-900 hover:text-gray-600 block px-3 py-2">
                Kontak
              </a>
              <div className="flex space-x-4 px-3 py-2">
                <Button variant="ghost" size="icon">
                  <Search className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <ShoppingBag className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}