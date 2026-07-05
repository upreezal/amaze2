import { Product, Testimonial, Benefit } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'jubah-noah',
    name: 'Jubah Noah Premium (Pria)',
    category: 'pria',
    price: 459000,
    originalPrice: 589000,
    image: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&q=80&w=800',
    description: 'Jubah minimalis dengan potongan modern, kancing eksklusif tersembunyi, dan saku dada elegan.',
    material: 'Toyobo Premium Class A',
    badge: 'Best Seller'
  },
  {
    id: 'gamis-albbi',
    name: 'Gamis Albbi Premium (Pria)',
    category: 'pria',
    price: 429000,
    originalPrice: 549000,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800',
    description: 'Gamis lengan panjang bertekstur selembut sutra, adem dipakai seharian dengan aksen lining kontras.',
    material: 'Lexus Silk Premium',
    badge: 'Eksklusif'
  },
  {
    id: 'abaya-agela',
    name: 'Abaya Agela Premium (Wanita)',
    category: 'wanita',
    price: 499000,
    originalPrice: 629000,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    description: 'Abaya anggun bersiluet longgar dengan detail lipit jatuh (drape feel) dan kancing mutiara mutakhir.',
    material: 'Fursan Silk Premium',
    badge: 'New Arrival'
  },
  {
    id: 'gamis-yusha',
    name: 'Gamis Yusha Emboss (Pria)',
    category: 'pria',
    price: 449000,
    originalPrice: 569000,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    description: 'Gamis eksklusif bermotif emboss mewah timbul halus. Sangat elegan untuk ibadah maupun formal.',
    material: 'Cotton Emboss Luxury',
    badge: 'Terlaris'
  },
  {
    id: 'abaya-dubai',
    name: 'Abaya Dubai Syar\'i (Wanita)',
    category: 'wanita',
    price: 549000,
    originalPrice: 699000,
    image: 'https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=800',
    description: 'Abaya khas Timur Tengah berbalut kain hitam pekat super adem, berhiaskan jahitan sulam emas halus.',
    material: 'Black Jetblack Saudi Premium',
    badge: 'Premium'
  },
  {
    id: 'jubah-khidr',
    name: 'Jubah Khidr Motif (Pria)',
    category: 'pria',
    price: 479000,
    originalPrice: 599000,
    image: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&q=80&w=800',
    description: 'Perpaduan jubah elegan klasik dengan sentuhan ornamen motif etnik premium pada kerah dan lengan.',
    material: 'Semi-Wool Silk Premium',
    badge: 'Limited Edition'
  }
];

export const BENEFITS: Benefit[] = [
  {
    title: 'Bahan Adem Premium',
    description: 'Menggunakan serat kain kualitas tertinggi seperti Toyobo Class A dan Lexus Silk yang sangat dingin di kulit serta menyerap keringat dengan sempurna.',
    iconName: 'Wind'
  },
  {
    title: 'Desain Elegan Modern',
    description: 'Potongan modern bertaraf butik internasional yang memberikan siluet ramping, mewah, namun tetap syar\'i dan menjaga adab berpakaian.',
    iconName: 'Crown'
  },
  {
    title: 'Nyaman Dipakai Seharian',
    description: 'Didesain khusus untuk iklim tropis Indonesia, memberikan kebebasan bergerak yang maksimal baik saat beribadah maupun bersosialisasi.',
    iconName: 'Smile'
  },
  {
    title: 'Kualitas Jahitan Terbaik',
    description: 'Setiap produk dijahit presisi oleh penjahit ahli berpengalaman dengan standar kerapihan double-stitch butik tanpa benang sisa.',
    iconName: 'Sparkles'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'H. Rahman Hakim',
    role: 'Pengusaha - Jakarta',
    text: 'Sangat puas dengan Jubah Noah Premium. Jahitannya benar-benar rapi setara butik ternama, bahannya pun dingin sekali meskipun dipakai seharian penuh saat acara silaturahmi keluarga.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 't2',
    name: 'Aisyah Wardhani',
    role: 'Kolektor Hijab - Bandung',
    text: 'Bahan Abaya Agela tebal tapi jatuh anggun banget, berkilau mewah tapi tidak mencolok. Suami bilang penampilannya sangat berkelas dan sopan. Bakal langganan terus di AMAZE!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 't3',
    name: 'Ustadz Fahri Ramadhan',
    role: 'Da\'i - Yogyakarta',
    text: 'Gamis Albbi ini sangat menunjang aktivitas dakwah saya. Potongannya longgar tapi tetap terlihat modern dan kekinian. Desain kancingnya eksklusif sekali.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'
  }
];
