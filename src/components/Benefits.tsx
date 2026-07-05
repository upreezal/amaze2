import React from 'react';
import { BENEFITS } from '../data';
import { Wind, Crown, Smile, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Wind: Wind,
  Crown: Crown,
  Smile: Smile,
  Sparkles: Sparkles,
};

export default function Benefits() {
  return (
    <section id="cara-pesan" className="py-24 bg-brand-navy text-white relative overflow-hidden">
      {/* Absolute ambient lights */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-brand-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-0 w-80 h-80 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-sans text-xs font-bold tracking-[0.3em] text-brand-gold uppercase">
            WHY AMAZE INDONESIA
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Mengapa Memilih Kami?
          </h2>
          <div className="h-[2px] w-12 bg-brand-gold mx-auto mt-2" />
          <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed max-w-lg mx-auto">
            Setiap detail dirancang dengan rasa hormat mendalam demi menghadirkan rasa percaya diri berbusana Muslim terbaik.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="benefits-grid">
          {BENEFITS.map((benefit, index) => {
            const IconComponent = iconMap[benefit.iconName] || Sparkles;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                key={benefit.title}
                className="group p-8 rounded-lg bg-white/5 border border-white/10 hover:border-brand-gold/40 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between space-y-6"
                id={`benefit-card-${index}`}
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 group-hover:bg-brand-gold flex items-center justify-center text-brand-gold group-hover:text-brand-navy transition-colors duration-300">
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Info Text */}
                <div className="space-y-3">
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-brand-gold transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-xs text-gray-300 leading-relaxed font-light">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Order process walkthrough: "Cara Pesan" */}
        <div className="mt-24 pt-16 border-t border-white/10" id="order-process-walkthrough">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-gold uppercase">SIMPLE STEPS</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">4 Langkah Mudah Berbelanja</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { step: '01', title: 'Pilih Koleksi', text: 'Telusuri koleksi premium kami dan klik "Tambah ke Keranjang" pada item yang Anda sukai.' },
              { step: '02', title: 'Isi Data Diri', text: 'Buka keranjang belanja, klik checkout, dan isi form pengiriman dengan lengkap.' },
              { step: '03', title: 'Kirim WhatsApp', text: 'Sistem kami akan memformat pesanan Anda menjadi chat WhatsApp yang rapi secara otomatis.' },
              { step: '04', title: 'Konfirmasi & Kirim', text: 'Admin kami segera memproses, memverifikasi pembayaran Anda, dan mengirimkan pesanan.' }
            ].map((stepItem, sIdx) => (
              <div key={sIdx} className="space-y-4 relative" id={`step-item-${sIdx}`}>
                {/* Number block with line connector for desktop */}
                <div className="relative flex justify-center">
                  <span className="font-serif text-4xl font-bold text-brand-gold/20 tracking-tighter">
                    {stepItem.step}
                  </span>
                </div>
                <div className="space-y-2 px-4">
                  <h4 className="font-serif text-base font-bold text-white">{stepItem.title}</h4>
                  <p className="font-sans text-[12px] text-gray-400 leading-relaxed font-light">{stepItem.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
