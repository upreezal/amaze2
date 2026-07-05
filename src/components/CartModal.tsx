import { CartItem } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, newQty: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export default function CartModal({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartModalProps) {
  
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-navy z-50 backdrop-blur-xs"
            onClick={onClose}
            id="cart-backdrop"
          />

          {/* Sliding Sidebar Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-brand-cream shadow-2xl z-51 flex flex-col border-l border-brand-beige"
            id="cart-drawer-panel"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-brand-beige flex items-center justify-between" id="cart-header">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag className="w-5 h-5 text-brand-gold" />
                <h2 className="font-serif text-lg font-bold text-brand-navy">Keranjang Belanja</h2>
                <span className="font-sans text-xs bg-brand-gold/15 text-brand-gold font-bold px-2 py-0.5 rounded-full">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-brand-beige rounded-full text-brand-navy transition-colors cursor-pointer"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4" id="cart-items-container">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-16 h-16 rounded-full bg-brand-beige/50 flex items-center justify-center text-brand-gold/80">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif text-base font-bold text-brand-navy">Keranjang Anda Kosong</p>
                    <p className="font-sans text-xs text-brand-navy/50 max-w-[240px]">
                      Jelajahi koleksi busana premium terbaik kami untuk menambah keanggunan gaya Anda.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="font-sans text-xs uppercase tracking-widest font-bold bg-brand-navy hover:bg-brand-gold text-white hover:text-brand-navy py-3 px-6 rounded-md transition-all duration-300 cursor-pointer"
                  >
                    Mulai Belanja
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={item.product.id}
                    className="flex items-center space-x-4 p-3 bg-white border border-brand-beige rounded-lg shadow-sm"
                    id={`cart-item-${item.product.id}`}
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-20 object-cover rounded bg-brand-cream border border-brand-beige"
                      referrerPolicy="no-referrer"
                    />

                    {/* Info Block */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="font-serif text-xs sm:text-sm font-bold text-brand-navy truncate">
                        {item.product.name}
                      </h4>
                      <p className="font-sans text-[10px] text-brand-gold uppercase tracking-wider font-semibold">
                        {item.product.material}
                      </p>
                      <p className="font-sans text-xs font-bold text-brand-navy">
                        {formatPrice(item.product.price)}
                      </p>

                      {/* Quantity Controller & Delete */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center space-x-2 border border-brand-beige rounded bg-brand-cream">
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                            className="p-1 hover:bg-brand-beige text-brand-navy transition-colors cursor-pointer"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-sans text-xs font-bold px-1.5 text-brand-navy min-w-[14px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-brand-beige text-brand-navy transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors cursor-pointer"
                          title="Hapus Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Drawer Footer & Invoice calculation */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-brand-beige bg-white space-y-4" id="cart-footer">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-brand-navy">
                    <span className="font-sans text-xs text-brand-navy/60 font-medium">Total Produk</span>
                    <span className="font-sans text-xs font-bold">
                      {cartItems.reduce((acc, item) => acc + item.quantity, 0)} Item
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-brand-navy">
                    <span className="font-sans text-xs text-brand-navy/60 font-medium">Estimasi Ongkir</span>
                    <span className="font-sans text-xs text-brand-gold font-bold uppercase tracking-widest">
                      Dihitung Admin
                    </span>
                  </div>
                  <div className="h-[1px] bg-brand-beige my-2" />
                  <div className="flex items-end justify-between text-brand-navy">
                    <span className="font-serif text-sm font-bold">Subtotal</span>
                    <span className="font-serif text-lg font-bold text-brand-navy">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={onProceedToCheckout}
                  className="w-full bg-brand-navy hover:bg-brand-gold text-white hover:text-brand-navy font-sans text-xs uppercase tracking-widest font-bold py-4 px-4 rounded-md transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-brand-navy/10 cursor-pointer"
                  id="btn-lanjut-pemesanan"
                >
                  <span>Lanjut ke Pemesanan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
