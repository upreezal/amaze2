import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import { Product, CartItem } from './types';
import { Check, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeToast, setActiveToast] = useState<{ id: string; message: string; productName: string } | null>(null);

  // Load cart from localStorage if exists
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('amz_cart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (err) {
      console.error('Error loading cart from localStorage', err);
    }
  }, []);

  // Save cart to localStorage
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    try {
      localStorage.setItem('amz_cart', JSON.stringify(items));
    } catch (err) {
      console.error('Error saving cart to localStorage', err);
    }
  };

  const handleAddToCart = (product: Product) => {
    const existingIndex = cartItems.findIndex((item) => item.product.id === product.id);
    let updatedCart: CartItem[] = [];

    if (existingIndex > -1) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart = [...cartItems, { product, quantity: 1 }];
    }

    saveCart(updatedCart);

    // Show premium toast
    const toastId = Date.now().toString();
    setActiveToast({
      id: toastId,
      productName: product.name,
      message: 'berhasil ditambahkan ke keranjang belanja.',
    });

    // Auto dismiss toast after 3 seconds
    setTimeout(() => {
      setActiveToast((prev) => (prev?.id === toastId ? null : prev));
    }, 3200);
  };

  const handleUpdateQty = (productId: string, newQty: number) => {
    if (newQty < 1) return;
    const updatedCart = cartItems.map((item) =>
      item.product.id === productId ? { ...item, quantity: newQty } : item
    );
    saveCart(updatedCart);
  };

  const handleRemoveItem = (productId: string) => {
    const updatedCart = cartItems.filter((item) => item.product.id !== productId);
    saveCart(updatedCart);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    handleNavigate('checkout-section');
  };

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Find height of header to offset scroll position
      const header = document.getElementById('navbar');
      const offset = header ? header.offsetHeight : 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleCheckoutSuccess = () => {
    // Clear cart after checkout
    saveCart([]);
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-navy antialiased font-sans selection:bg-brand-gold/30 selection:text-brand-navy relative" id="applet-viewport">
      
      {/* Decorative Golden Ambient Line on Top of Screen */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-navy via-brand-gold to-brand-navy z-50 pointer-events-none" />

      {/* Embedded Toast Notification */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed top-20 right-4 left-4 sm:left-auto sm:right-6 z-50 max-w-sm bg-white border border-brand-gold p-4 rounded-lg shadow-2xl flex items-start space-x-3.5"
            id="glowing-cart-toast"
          >
            <div className="w-8 h-8 rounded-full bg-green-50 border border-green-200 flex items-center justify-center text-green-600 shrink-0">
              <Check className="w-4.5 h-4.5" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-serif text-xs font-bold text-brand-navy">Produk Ditambahkan!</p>
              <p className="font-sans text-[11px] text-brand-navy/80 mt-0.5 leading-tight">
                <strong>{activeToast.productName}</strong> {activeToast.message}
              </p>
              <button
                onClick={() => {
                  setActiveToast(null);
                  setIsCartOpen(true);
                }}
                className="mt-2 flex items-center space-x-1 font-sans text-[10px] font-bold text-brand-gold uppercase tracking-wider hover:text-brand-gold-dark transition-colors cursor-pointer"
              >
                <span>Lihat Keranjang</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              onClick={() => setActiveToast(null)}
              className="text-brand-navy/30 hover:text-brand-navy font-bold text-xs p-1"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar Component */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Hero Opening Slider Banner */}
      <Hero
        onExploreClick={() => handleNavigate('koleksi')}
        onWhatsAppClick={() => handleNavigate('checkout-section')}
      />

      {/* Brand Narrative Story Section */}
      <About />

      {/* Premium Boutique Best Sellers Section */}
      <Products onAddToCart={handleAddToCart} />

      {/* Brand Virtues / "Mengapa Memilih Kami" Walkthrough Section */}
      <Benefits />

      {/* High Prestige Social Proof Testimonials Section */}
      <Testimonials />

      {/* Smart Order & Delivery Checkout Form Block */}
      <Checkout cartItems={cartItems} onSubmitSuccess={handleCheckoutSuccess} />

      {/* Specific Aesthetic Copyright Footer */}
      <Footer />

      {/* Sliding Side Shopping Cart Drawer */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />
    </div>
  );
}
