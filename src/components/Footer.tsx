import { Instagram, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Banner Block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5 items-center">
          
          {/* Logo Name */}
          <div className="md:col-span-5 text-left" id="footer-logo-block">
            <h3 className="font-serif text-2xl font-bold tracking-widest text-brand-gold">
              AMAZE INDONESIA
            </h3>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gray-400 mt-1">
              Premium Modest Fashion Brand
            </p>
            <p className="font-sans text-xs text-gray-400 mt-4 max-w-sm leading-relaxed">
              Menghadirkan keanggunan, kenyamanan eksklusif, dan material terbaik untuk menunjang penampilan syar'i modern Anda.
            </p>
          </div>

          {/* Shopee & Instagram Links */}
          <div className="md:col-span-7 flex flex-wrap gap-4 sm:gap-6 md:justify-end" id="footer-social-links">
            {/* Instagram Link */}
            <a
              href="https://www.instagram.com/amzindonesia/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-3 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-gold/40 text-gray-200 hover:text-brand-gold transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold"
              id="footer-insta-btn"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>

            {/* Shopee Link */}
            <a
              href="https://shopee.co.id/amzindonesia"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-3 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-gold/40 text-gray-200 hover:text-brand-gold transition-all duration-300 font-sans text-xs uppercase tracking-widest font-bold"
              id="footer-shopee-btn"
            >
              <svg
                className="w-4 h-4 fill-current text-[#EE4D2D]"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19.112 5.37a2.21 2.21 0 00-1.282-.37h-.934c-.161-2.455-1.787-4.223-4.223-4.223S8.437 2.545 8.276 5H7.31a2.203 2.203 0 00-1.282.37A2.08 2.08 0 005.15 6.786l-1.39 12.5a2.247 2.247 0 00.584 1.776c.451.481 1.082.753 1.748.753h11.815c.667 0 1.298-.272 1.748-.753a2.25 2.25 0 00.584-1.776l-1.39-12.5a2.082 2.082 0 00-.882-1.416zM12.673 1.833c1.782 0 2.875 1.34 3.018 3.167H9.654c.143-1.826 1.237-3.167 3.019-3.167zM18.156 19c-.114.122-.275.191-.45.191H5.892c-.174 0-.335-.069-.45-.191a.576.576 0 01-.15-.455l1.39-12.5c.018-.163.155-.286.319-.286h11.458c.164 0 .301.123.319.286l1.39 12.5a.574.574 0 01-.15.455z" />
              </svg>
              <span>Shopee Premium</span>
            </a>
          </div>

        </div>

        {/* Bottom copyright line EXACTLY as requested */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left" id="footer-copyright-block">
          <p className="font-sans text-[11px] sm:text-xs text-gray-400 tracking-wider">
            Copyright © AMZ | Website Developed By ArrizalGFX.
          </p>
          <p className="font-sans text-[10px] sm:text-xs text-gray-500">
            Premium Craftsmanship, Hand-stitched with love in Indonesia.
          </p>
        </div>

      </div>
    </footer>
  );
}
