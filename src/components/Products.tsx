import { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  onOpenQuickView?: (product: Product) => void;
}

export default function Products({ onAddToCart, onOpenQuickView }: ProductsProps) {
  const [activeFilter, setActiveFilter] = useState<'semua' | 'pria' | 'wanita'>('semua');

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === 'semua') return true;
    return product.category === activeFilter;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="koleksi" className="py-24 bg-brand-cream border-t border-brand-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-sans text-xs font-bold tracking-[0.3em] text-brand-gold uppercase">
            Signature Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-navy tracking-tight">
            Koleksi Unggulan Best Sellers
          </h2>
          <div className="h-[2px] w-12 bg-brand-gold mx-auto mt-2" />
          <p className="font-sans text-xs sm:text-sm text-brand-navy/60 leading-relaxed max-w-lg mx-auto">
            Daftar busana Muslim terfavorit pilihan pelanggan setia AMAZE. Dapatkan penawaran harga spesial peluncuran perdana hari ini.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center space-x-2 sm:space-x-4 mb-12" id="product-filters">
          {(['semua', 'pria', 'wanita'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-brand-navy text-white shadow-md shadow-brand-navy/10 border border-brand-navy'
                  : 'bg-white hover:bg-brand-beige text-brand-navy/80 border border-brand-beige'
              }`}
            >
              {filter === 'semua' ? 'Semua' : filter === 'pria' ? 'Koleksi Pria' : 'Koleksi Wanita'}
            </button>
          ))}
        </div>

        {/* Products Grid with Framer Motion Staggered Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
          id="products-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                className="group flex flex-col bg-white rounded-lg overflow-hidden border border-brand-beige shadow-sm hover:shadow-xl hover:border-brand-gold/40 transition-all duration-500 relative"
                id={`product-${product.id}`}
              >
                {/* Product Badge */}
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 bg-brand-gold text-brand-navy text-[10px] font-sans font-bold uppercase tracking-widest py-1 px-3 rounded shadow-sm">
                    {product.badge}
                  </span>
                )}

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-xs flex items-center space-x-1 py-1 px-2.5 rounded shadow-sm text-brand-gold">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="text-[10px] font-bold text-brand-navy font-sans">4.9</span>
                </div>

                {/* Image Container with Hover Zoom & Overlay Action */}
                <div className="relative aspect-[3/4] overflow-hidden bg-brand-cream">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Darkening Overlay */}
                  <div className="absolute inset-0 bg-brand-navy/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                    {onOpenQuickView && (
                      <button
                        onClick={() => onOpenQuickView(product)}
                        className="bg-white hover:bg-brand-gold hover:text-brand-navy text-brand-navy p-3 rounded-full shadow-lg transition-colors cursor-pointer"
                        title="Lihat Detail"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => onAddToCart(product)}
                      className="bg-brand-navy hover:bg-brand-gold text-white hover:text-brand-navy px-5 py-3 rounded-md shadow-lg font-sans text-xs uppercase tracking-widest font-bold flex items-center space-x-2 transition-all cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Masuk Keranjang</span>
                    </button>
                  </div>
                </div>

                {/* Product Info Block */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="font-sans text-[10px] uppercase tracking-widest text-brand-gold font-bold">
                      {product.material}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-brand-navy tracking-tight line-clamp-1 group-hover:text-brand-gold transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="font-sans text-[12px] text-brand-navy/60 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Price & Cart Actions */}
                  <div className="pt-4 border-t border-brand-beige/50 flex items-center justify-between">
                    <div className="flex flex-col">
                      {product.originalPrice && (
                        <span className="font-sans text-xs text-brand-navy/40 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                      <span className="font-serif text-base sm:text-lg font-bold text-brand-navy">
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    {/* Quick Desktop Add button (if hover didn't trigger, visible on mobile easily) */}
                    <button
                      onClick={() => onAddToCart(product)}
                      className="sm:hidden lg:flex bg-brand-cream hover:bg-brand-gold text-brand-navy p-2.5 rounded-full border border-brand-gold/30 hover:border-brand-gold transition-colors cursor-pointer"
                      title="Tambah ke Keranjang"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
