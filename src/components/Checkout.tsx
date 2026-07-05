import React, { useState, useRef, useEffect } from 'react';
import { CartItem, CheckoutForm } from '../types';
import { User, Phone, MapPin, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface CheckoutProps {
  cartItems: CartItem[];
  onSubmitSuccess: () => void;
}

export default function Checkout({ cartItems, onSubmitSuccess }: CheckoutProps) {
  const [formData, setFormData] = useState<CheckoutForm>({
    name: '',
    whatsapp: '',
    address: '',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState<Partial<CheckoutForm>>({});
  const [isSuccess, setIsSuccess] = useState(false);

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

  const validateForm = (): boolean => {
    const errors: Partial<CheckoutForm> = {};
    if (!formData.name.trim()) {
      errors.name = 'Nama lengkap wajib diisi';
    }
    if (!formData.whatsapp.trim()) {
      errors.whatsapp = 'Nomor WhatsApp aktif wajib diisi';
    } else if (!/^[0-9+() -]{9,18}$/.test(formData.whatsapp.trim())) {
      errors.whatsapp = 'Format nomor WhatsApp tidak valid';
    }
    if (!formData.address.trim()) {
      errors.address = 'Alamat pengiriman lengkap wajib diisi';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error dynamically
    if (formErrors[name as keyof CheckoutForm]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert('Keranjang belanja Anda masih kosong. Silakan tambahkan koleksi terlebih dahulu.');
      return;
    }

    if (!validateForm()) {
      return;
    }

    // Generate WhatsApp Text format
    const adminPhoneNumber = '+6285158993182'; // target phone number +62 851-5899-3182
    
    let orderListText = '';
    cartItems.forEach((item, index) => {
      orderListText += `${index + 1}. *${item.product.name}* (x${item.quantity}) - ${formatPrice(item.product.price * item.quantity)}\n`;
    });

    const waMessage = 
`Assalamu'alaikum Admin AMAZE Indonesia, saya ingin memesan produk premium berikut:

*DAFTAR PESANAN:*
${orderListText}
*TOTAL PEMBAYARAN:* ${formatPrice(subtotal)}

*DATA PENGIRIMAN:*
- *Nama Lengkap:* ${formData.name.trim()}
- *No. WhatsApp:* ${formData.whatsapp.trim()}
- *Alamat Lengkap:* ${formData.address.trim()}
${formData.notes.trim() ? `- *Catatan:* ${formData.notes.trim()}\n` : ''}
Mohon segera diinformasikan total ongkos kirim serta rekening pembayarannya ya min. Terima kasih!`;

    const encodedMessage = encodeURIComponent(waMessage);
    const whatsappUrl = `https://wa.me/${adminPhoneNumber.replace('+', '')}?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    setIsSuccess(true);
    onSubmitSuccess();
  };

  return (
    <section id="checkout-section" className="py-24 bg-brand-cream border-t border-brand-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-sans text-xs font-bold tracking-[0.3em] text-brand-gold uppercase">
            SECURE ORDER FORM
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-navy tracking-tight">
            Pemesanan &amp; Checkout
          </h2>
          <div className="h-[2px] w-12 bg-brand-gold mx-auto mt-2" />
          <p className="font-sans text-xs sm:text-sm text-brand-navy/60 leading-relaxed max-w-lg mx-auto">
            Isi formulir pengiriman di bawah ini secara lengkap. Pesanan Anda akan dikirim langsung via obrolan WhatsApp terenkripsi untuk konfirmasi kilat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="checkout-grid">
          
          {/* Checkout Form Card */}
          <div className="lg:col-span-7 bg-white p-8 rounded-lg border border-brand-beige shadow-sm">
            <h3 className="font-serif text-xl font-bold text-brand-navy mb-6 pb-4 border-b border-brand-beige">
              Formulir Pengiriman
            </h3>

            {isSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md flex items-start space-x-3 text-green-800">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Pesanan Berhasil Dikirim!</p>
                  <p className="mt-1">
                    Detail pesanan Anda sedang diarahkan ke WhatsApp admin AMAZE Indonesia. Jika jendela chat tidak terbuka otomatis, silakan periksa popup blocker browser Anda.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleCheckoutSubmit} className="space-y-6" id="delivery-form">
              {/* Full Name Input */}
              <div className="space-y-1.5 relative">
                <label htmlFor="name-input" className="block font-sans text-xs uppercase tracking-wider font-bold text-brand-navy/80">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-brand-gold">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    id="name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Contoh: Arrizal GFX"
                    className={`w-full bg-brand-cream border text-sm rounded-md py-3 pl-10 pr-4 text-brand-navy focus:outline-hidden focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-colors ${
                      formErrors.name ? 'border-red-400 focus:ring-red-400' : 'border-brand-beige'
                    }`}
                  />
                </div>
                {formErrors.name && (
                  <p className="text-red-500 text-xs flex items-center space-x-1 pt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{formErrors.name}</span>
                  </p>
                )}
              </div>

              {/* WhatsApp Phone Number */}
              <div className="space-y-1.5 relative">
                <label htmlFor="whatsapp-input" className="block font-sans text-xs uppercase tracking-wider font-bold text-brand-navy/80">
                  Nomor WhatsApp <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-brand-gold">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    id="whatsapp-input"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    placeholder="Contoh: 085158993182"
                    className={`w-full bg-brand-cream border text-sm rounded-md py-3 pl-10 pr-4 text-brand-navy focus:outline-hidden focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-colors ${
                      formErrors.whatsapp ? 'border-red-400 focus:ring-red-400' : 'border-brand-beige'
                    }`}
                  />
                </div>
                {formErrors.whatsapp && (
                  <p className="text-red-500 text-xs flex items-center space-x-1 pt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{formErrors.whatsapp}</span>
                  </p>
                )}
                <p className="text-[11px] text-brand-navy/40 font-sans font-light">
                  Pastikan nomor aktif agar admin kami dapat mengonfirmasi no resi pengiriman.
                </p>
              </div>

              {/* Full Address */}
              <div className="space-y-1.5 relative">
                <label htmlFor="address-input" className="block font-sans text-xs uppercase tracking-wider font-bold text-brand-navy/80">
                  Alamat Lengkap Pengiriman <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute top-3 left-3 text-brand-gold">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <textarea
                    id="address-input"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Tuliskan nama jalan, RT/RW, kelurahan, kecamatan, kabupaten/kota, provinsi, dan kode pos dengan detail..."
                    className={`w-full bg-brand-cream border text-sm rounded-md py-3 pl-10 pr-4 text-brand-navy focus:outline-hidden focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-colors resize-none ${
                      formErrors.address ? 'border-red-400 focus:ring-red-400' : 'border-brand-beige'
                    }`}
                  />
                </div>
                {formErrors.address && (
                  <p className="text-red-500 text-xs flex items-center space-x-1 pt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{formErrors.address}</span>
                  </p>
                )}
              </div>

              {/* Optional Notes */}
              <div className="space-y-1.5 relative">
                <label htmlFor="notes-input" className="block font-sans text-xs uppercase tracking-wider font-bold text-brand-navy/80">
                  Catatan Tambahan <span className="text-brand-navy/40 font-light">(Opsional)</span>
                </label>
                <div className="relative">
                  <span className="absolute top-3 left-3 text-brand-gold">
                    <FileText className="w-4 h-4" />
                  </span>
                  <textarea
                    id="notes-input"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Contoh: Ukuran Jubah Noah minta diganti XL, kirim pakai kado premium, dll."
                    className="w-full bg-brand-cream border border-brand-beige text-sm rounded-md py-3 pl-10 pr-4 text-brand-navy focus:outline-hidden focus:ring-1 focus:ring-brand-gold focus:border-brand-gold transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Large WhatsApp Action CTA */}
              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-sans text-xs uppercase tracking-widest font-bold py-4 px-4 rounded-md shadow-md transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer mt-8"
                id="btn-checkout-whatsapp"
              >
                {/* Custom Inline WA Icon SVG */}
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.419 9.86-9.86.001-2.636-1.024-5.115-2.884-6.978C16.59 1.902 14.121.879 11.48.879c-5.437 0-9.857 4.418-9.859 9.86-.001 1.769.485 3.493 1.411 5.014L1.99 21.6l6.005-1.574H6.647zm11.306-6.574c-.313-.156-1.85-.913-2.137-1.017-.287-.104-.497-.156-.706.156-.21.312-.811 1.017-.993 1.224-.182.208-.364.23-.677.074-1.291-.643-2.153-1.102-3.014-2.583-.22-.376.22-.35.629-1.162.062-.124.03-.233-.016-.327-.047-.094-.419-1.01-.574-1.38-.152-.363-.306-.313-.42-.319-.107-.005-.23-.006-.353-.006s-.323.046-.492.23c-.169.182-.645.63-.645 1.537s.66 1.785.75 1.907c.093.124 1.3 1.983 3.15 2.782.44.19.782.304 1.05.39.442.14.844.12 1.161.072.353-.053 1.85-.756 2.112-1.448.262-.692.262-1.284.185-1.405-.078-.121-.287-.174-.599-.33z" />
                </svg>
                <span className="font-bold tracking-widest text-xs">Kirim Pesanan via WhatsApp</span>
              </button>
            </form>
          </div>

          {/* Invoice Summary Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-lg border border-brand-beige shadow-sm">
              <h3 className="font-serif text-lg font-bold text-brand-navy mb-6 pb-4 border-b border-brand-beige">
                Ringkasan Belanja
              </h3>

              {cartItems.length === 0 ? (
                <div className="py-8 text-center text-brand-navy/50 font-sans text-xs">
                  Belum ada produk terpilih di keranjang belanja.
                </div>
              ) : (
                <div className="space-y-4" id="checkout-summary-items">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between items-start space-x-4">
                      <div className="flex space-x-3">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-10 h-12 object-cover rounded bg-brand-cream border border-brand-beige"
                          referrerPolicy="no-referrer"
                        />
                        <div className="text-left">
                          <h4 className="font-serif text-xs font-bold text-brand-navy leading-tight">
                            {item.product.name}
                          </h4>
                          <p className="font-sans text-[10px] text-brand-gold uppercase tracking-wider font-semibold mt-0.5">
                            {item.product.material}
                          </p>
                          <p className="font-sans text-xs text-brand-navy/60">
                            Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-sans text-xs font-bold text-brand-navy">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-brand-beige space-y-2 text-brand-navy">
                    <div className="flex justify-between text-xs font-sans text-brand-navy/60">
                      <span>Total Produk</span>
                      <span>{cartItems.reduce((acc, item) => acc + item.quantity, 0)} Item</span>
                    </div>
                    <div className="flex justify-between text-xs font-sans text-brand-navy/60">
                      <span>Estimasi Ongkos Kirim</span>
                      <span className="text-brand-gold font-bold uppercase text-[10px] tracking-widest">
                        Dihitung Admin
                      </span>
                    </div>
                    <div className="h-[1px] bg-brand-beige my-2" />
                    <div className="flex justify-between items-end">
                      <span className="font-serif text-sm font-bold">Total Pembayaran</span>
                      <span className="font-serif text-base sm:text-lg font-bold text-brand-navy">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Guarantees Card */}
            <div className="bg-brand-beige/20 p-6 rounded-lg border border-brand-beige/50 text-left space-y-4">
              <h4 className="font-serif text-xs font-bold text-brand-navy uppercase tracking-widest">
                Garansi Transaksi AMAZE
              </h4>
              <ul className="space-y-2.5 font-sans text-xs text-brand-navy/70 leading-relaxed font-light">
                <li className="flex items-start space-x-2">
                  <span className="text-brand-gold font-bold mt-0.5">✓</span>
                  <span><strong>100% Produk Original:</strong> Diproduksi mandiri langsung di workshop AMAZE.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-brand-gold font-bold mt-0.5">✓</span>
                  <span><strong>Kemasan Premium:</strong> Dikemas dengan box kokoh nan mewah eksklusif.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-brand-gold font-bold mt-0.5">✓</span>
                  <span><strong>Konsultasi Ukuran:</strong> Admin akan mengukur panjang badan &amp; lingkar dada via WhatsApp sebelum dikirim.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
