import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ cartCount, onCartClick, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'Koleksi', id: 'koleksi' },
    { label: 'Tentang', id: 'tentang' },
    { label: 'Cara Pesan', id: 'cara-pesan' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-45 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-cream/95 backdrop-blur-md shadow-sm border-b border-brand-beige py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <div 
              className="flex flex-col cursor-pointer group"
              onClick={() => handleItemClick('home')}
              id="brand-logo"
            >
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-brand-navy group-hover:text-brand-gold transition-colors duration-300">
                AMAZE
              </span>
              <span className="text-[9px] tracking-[0.3em] text-brand-gold font-medium uppercase -mt-1 pl-0.5">
                INDONESIA
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="font-sans text-xs uppercase tracking-widest font-semibold text-brand-navy/80 hover:text-brand-gold transition-colors duration-300 cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-brand-gold after:transition-all hover:after:w-full"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Cart and Mobile Action Buttons */}
            <div className="flex items-center space-x-4" id="nav-actions">
              <button
                onClick={onCartClick}
                className="relative p-2.5 rounded-full hover:bg-brand-beige transition-colors duration-300 text-brand-navy cursor-pointer group"
                aria-label="Shopping Cart"
                id="cart-icon-btn"
              >
                <ShoppingBag className="w-5 h-5 group-hover:text-brand-gold transition-colors duration-300" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-1 right-1 bg-brand-gold text-brand-navy text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-brand-cream shadow-sm"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 rounded-full hover:bg-brand-beige transition-colors duration-300 text-brand-navy cursor-pointer"
                aria-label="Toggle Menu"
                id="mobile-menu-btn"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-40 bg-brand-cream border-b border-brand-beige shadow-lg pt-24 pb-8 px-6 md:hidden"
            id="mobile-drawer"
          >
            <div className="flex flex-col space-y-5">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="flex items-center justify-between text-left font-sans text-sm uppercase tracking-widest font-semibold text-brand-navy py-2 border-b border-brand-beige/50 hover:text-brand-gold transition-colors duration-200 cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-brand-gold" />
                </button>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onCartClick();
                }}
                className="w-full mt-4 bg-brand-navy hover:bg-brand-gold text-white hover:text-brand-navy font-semibold text-xs uppercase tracking-widest py-3.5 px-4 rounded-md transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Buka Keranjang ({cartCount})</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
