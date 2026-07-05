import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onWhatsAppClick: () => void;
}

export default function Hero({ onExploreClick, onWhatsAppClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-brand-cream pt-20 overflow-hidden"
    >
      {/* Background Decorative Patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-beige/30 -skew-x-12 transform origin-top-right pointer-events-none" />
      <div className="absolute -bottom-48 -left-48 w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text Info */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2"
              id="hero-badge-container"
            >
              <span className="h-[1px] w-8 bg-brand-gold" />
              <span className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.3em] text-brand-gold uppercase">
                Koleksi Eksklusif AMAZE 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-brand-navy leading-[1.1]"
              id="hero-heading"
            >
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold font-serif italic font-normal">
                Modest Style
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-sm sm:text-base md:text-lg text-brand-navy/70 max-w-xl font-normal leading-relaxed"
              id="hero-subheadline"
            >
              Premium Gamis, Abaya, &amp; Jubah dengan bahan pilihan terbaik untuk kenyamanan beraktivitas dan keanggunan yang abadi. Dirancang eksklusif, dijahit presisi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
              id="hero-cta-group"
            >
              <button
                onClick={onExploreClick}
                className="group relative bg-brand-navy hover:bg-brand-gold text-white hover:text-brand-navy font-sans text-xs uppercase tracking-widest font-bold py-4 px-8 rounded-md transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-brand-navy/10 cursor-pointer"
                id="btn-lihat-koleksi"
              >
                <span>Lihat Koleksi</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onWhatsAppClick}
                className="group relative bg-transparent hover:bg-brand-beige text-brand-navy border border-brand-gold hover:border-brand-navy font-sans text-xs uppercase tracking-widest font-bold py-4 px-8 rounded-md transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                id="btn-pesan-wa-hero"
              >
                {/* Embedded WA Icon */}
                <svg
                  className="w-4 h-4 fill-current text-green-600 group-hover:scale-110 transition-transform"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.419 9.86-9.86.001-2.636-1.024-5.115-2.884-6.978C16.59 1.902 14.121.879 11.48.879c-5.437 0-9.857 4.418-9.859 9.86-.001 1.769.485 3.493 1.411 5.014L1.99 21.6l6.005-1.574H6.647zm11.306-6.574c-.313-.156-1.85-.913-2.137-1.017-.287-.104-.497-.156-.706.156-.21.312-.811 1.017-.993 1.224-.182.208-.364.23-.677.074-1.291-.643-2.153-1.102-3.014-2.583-.22-.376.22-.35.629-1.162.062-.124.03-.233-.016-.327-.047-.094-.419-1.01-.574-1.38-.152-.363-.306-.313-.42-.319-.107-.005-.23-.006-.353-.006s-.323.046-.492.23c-.169.182-.645.63-.645 1.537s.66 1.785.75 1.907c.093.124 1.3 1.983 3.15 2.782.44.19.782.304 1.05.39.442.14.844.12 1.161.072.353-.053 1.85-.756 2.112-1.448.262-.692.262-1.284.185-1.405-.078-.121-.287-.174-.599-.33z" />
                </svg>
                <span>Pesan via WhatsApp</span>
              </button>
            </motion.div>

            {/* Quick trust highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-brand-beige/50 max-w-lg"
              id="hero-trust-highlights"
            >
              <div>
                <p className="font-serif text-lg sm:text-2xl font-bold text-brand-navy">100%</p>
                <p className="font-sans text-[10px] sm:text-xs text-brand-navy/60 uppercase tracking-widest">Premium Silk</p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-2xl font-bold text-brand-navy">Butik</p>
                <p className="font-sans text-[10px] sm:text-xs text-brand-navy/60 uppercase tracking-widest">Jahitan Halus</p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-2xl font-bold text-brand-navy">10rb+</p>
                <p className="font-sans text-[10px] sm:text-xs text-brand-navy/60 uppercase tracking-widest">Pelanggan Puas</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Premium Lookbook Image Side */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end" id="hero-image-side">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-[4/5] bg-brand-beige/50 p-3 sm:p-4 border border-brand-gold/30 rounded-lg shadow-xl overflow-hidden"
            >
              {/* Gold frame overlay corner */}
              <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-brand-gold pointer-events-none" />
              <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-brand-gold pointer-events-none" />

              <div className="w-full h-full overflow-hidden rounded relative">
                {/* High quality modest lookbook model image */}
                <img
                  src="https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&q=80&w=800"
                  alt="Amaze Indonesia Premium Modest Wear Lookbook"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Elegant overlay card */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-cream/90 backdrop-blur-sm p-4 border border-brand-beige shadow-lg rounded">
                  <p className="font-serif text-sm font-bold text-brand-navy">Premium Abaya &amp; Jubah Series</p>
                  <p className="font-sans text-[10px] text-brand-gold uppercase tracking-wider mt-0.5">Bahan Toyobo &amp; Lexus Silk Grade A</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
