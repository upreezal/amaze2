import { Sparkles, Heart, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="tentang" className="py-24 bg-brand-cream border-t border-brand-beige relative overflow-hidden">
      {/* Decorative floral/geometric faint background circle */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-brand-beige/40 blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Storytelling Side */}
          <div className="lg:col-span-5 order-2 lg:order-1" id="about-visual-side">
            <div className="relative">
              {/* Back border effect */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-brand-gold rounded-lg pointer-events-none translate-x-2 translate-y-2" />
              
              <div className="relative aspect-[3/4] bg-brand-beige rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1549064482-6779ba3292fe?auto=format&fit=crop&q=80&w=800"
                  alt="Amaze Indonesia Premium Fabric Craftsmanship"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating statement card */}
                <div className="absolute top-6 right-6 bg-brand-navy text-white p-4 max-w-[200px] shadow-2xl rounded border border-brand-gold/30">
                  <p className="font-serif text-lg font-bold text-brand-gold">Meticulous Craft</p>
                  <p className="font-sans text-[10px] text-gray-300 mt-1 leading-relaxed">Setiap pola dan helai benang dirancang presisi untuk keanggunan sejati.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative Storytelling Side */}
          <div className="lg:col-span-7 space-y-8 order-1 lg:order-2" id="about-narrative-side">
            <div className="space-y-3">
              <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-gold uppercase">
                The Story of AMAZE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-navy tracking-tight">
                Keanggunan Berbusana Syar'i Tanpa Batas Nyaman
              </h2>
              <div className="h-[2px] w-16 bg-brand-gold mt-4" />
            </div>

            <div className="space-y-6 text-brand-navy/80 font-sans text-sm sm:text-base leading-relaxed">
              <p>
                Lahir dari kerinduan akan busana Muslim premium yang tidak hanya anggun dipandang, namun juga menawarkan kenyamanan maksimal di iklim tropis Indonesia. <strong>AMAZE INDONESIA</strong> hadir sebagai representasi kemewahan sederhana (quiet luxury) bagi Anda yang menghargai kualitas terbaik.
              </p>
              <p>
                Kami percaya bahwa berbusana syar'i adalah sebuah kehormatan dan keindahan. Oleh karena itu, setiap jubah, gamis, dan abaya yang kami ciptakan melewati riset tekstil mendalam. Kami hanya memilih serat benang terbaik, diproses dengan ketelitian butik, menghasilkan mahakarya yang sejuk saat dikenakan dan berkelas dalam penampilan.
              </p>
            </div>

            {/* Quick Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-brand-beige" id="about-pillars">
              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-2 text-brand-gold">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-serif font-bold text-sm text-brand-navy">Desain Autentik</span>
                </div>
                <p className="text-[12px] text-brand-navy/60 leading-relaxed">
                  Bukan tiruan. Pola potongan dibuat khusus agar pas dengan proporsi tubuh Nusantara.
                </p>
              </div>

              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-2 text-brand-gold">
                  <Heart className="w-4 h-4" />
                  <span className="font-serif font-bold text-sm text-brand-navy">Kenyamanan Utama</span>
                </div>
                <p className="text-[12px] text-brand-navy/60 leading-relaxed">
                  Serat katun &amp; silk premium memberikan sirkulasi udara optimal sepanjang hari.
                </p>
              </div>

              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-2 text-brand-gold">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-serif font-bold text-sm text-brand-navy">Garansi Mutu</span>
                </div>
                <p className="text-[12px] text-brand-navy/60 leading-relaxed">
                  Setiap jahitan diinspeksi secara ketat demi kepuasan dan kepercayaan pelanggan.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
