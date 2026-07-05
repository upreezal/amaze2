import { TESTIMONIALS } from '../data';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-cream border-t border-brand-beige relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-sans text-xs font-bold tracking-[0.3em] text-brand-gold uppercase">
            REVIEWS &amp; TESTIMONI
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-navy tracking-tight">
            Apa Kata Mereka?
          </h2>
          <div className="h-[2px] w-12 bg-brand-gold mx-auto mt-2" />
          <p className="font-sans text-xs sm:text-sm text-brand-navy/60 leading-relaxed max-w-lg mx-auto">
            Ulasan jujur langsung dari para pelanggan istimewa yang telah merasakan kemewahan dan kenyamanan material AMAZE INDONESIA.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10" id="testimonials-grid">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              key={testimonial.id}
              className="relative p-8 bg-white border border-brand-beige rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6"
              id={`testimonial-${testimonial.id}`}
            >
              {/* Quote Mark background decorator */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-beige/50 pointer-events-none stroke-1" />

              {/* Text content */}
              <div className="space-y-4 relative z-10">
                {/* 5 Star rating */}
                <div className="flex space-x-1 text-brand-gold" id="stars-row">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="font-sans text-[13px] sm:text-sm text-brand-navy/80 italic leading-relaxed font-light">
                  "{testimonial.text}"
                </p>
              </div>

              {/* User Identity */}
              <div className="flex items-center space-x-4 border-t border-brand-beige/50 pt-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover border border-brand-gold/30"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="font-serif text-sm font-bold text-brand-navy">
                    {testimonial.name}
                  </h4>
                  <p className="font-sans text-[10px] text-brand-gold uppercase tracking-wider font-medium">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
