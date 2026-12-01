/**
 * ============================================================================
 * DATA MENU & KONFIGURASI PIZZA HOUSE (MUDAH DIEDIT)
 * ============================================================================
 * Ubah harga, nama menu, jam operasional, alamat contoh, atau nomor WhatsApp
 * di file ini. Seluruh data di bawah adalah data contoh yang dapat disesuaikan.
 */

const SITE_CONFIG = {
  brandName: "Pizza House",
  tagline: "Hangat dari Oven, Nikmat Setiap Potongan",
  // Nomor WhatsApp tujuan (format internasional tanpa '+' atau spasi) — sesuaikan dengan nomor toko
  whatsappNumber: "6281284201900",
  // Alamat pengiriman contoh yang terlihat natural (dapat diedit pelanggan di UI)
  defaultAddress: {
    label: "Rumah",
    detail: "Jl. Kemang Raya No. 48, Jakarta Selatan",
  },
  addressPresets: [
    {
      label: "Rumah — Kemang",
      detail: "Jl. Kemang Raya No. 48, Jakarta Selatan",
    },
    {
      label: "Kantor — Sudirman",
      detail: "Menara Sudirman Lt. 12, Jl. Jend. Sudirman, Jakarta",
    },
    {
      label: "Apartemen — Senopati",
      detail: "Jl. Senopati No. 24, Kebayoran Baru, Jakarta Selatan",
    },
  ],
  // Ongkos kirim contoh (Rp 0 jika subtotal >= freeDeliveryThreshold)
  deliveryFee: 12000,
  freeDeliveryThreshold: 150000,
  // Informasi restoran, kontak & jam operasional contoh (mudah diedit)
  restaurantInfo: {
    description:
      "Pizza House menyajikan pizza panggang hangat, pasta segar, camilan pendamping, dan minuman dingin pilihan untuk dinikmati setiap hari.",
    address: "Jl. Kemang Raya No. 48, Kebayoran Baru, Jakarta Selatan",
    phoneDisplay: "+62 812-8420-1900",
    email: "halo@pizzahouse-demo.example",
    operatingHours: [
      { day: "Senin - Kamis", hours: "10.00 - 22.00 WIB" },
      { day: "Jumat - Minggu", hours: "10.00 - 23.00 WIB" },
    ],
    socials: [
      { name: "Instagram", handle: "@pizzahouse.id", url: "#footer" },
      { name: "TikTok", handle: "@pizzahouse.id", url: "#footer" },
      { name: "WhatsApp", handle: "Pesan Cepat", url: "#keranjang" },
    ],
  },
};

const CATEGORIES = [
  { id: "all", name: "Semua", icon: "grid" },
  { id: "pizza", name: "Pizza", icon: "pizza" },
  { id: "pasta", name: "Pasta", icon: "utensils" },
  { id: "sides", name: "Side Dishes", icon: "flame" },
  { id: "minuman", name: "Minuman", icon: "cup" },
  { id: "combo", name: "Paket Combo", icon: "sparkles" },
];

const NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "Paket Pesta Hemat 20%",
    message: "Nikmati Paket Pesta Pizza House dengan potongan harga spesial untuk kumpul santai.",
    time: "Baru saja",
    unread: true,
  },
  {
    id: "notif-2",
    title: "Gratis Ongkos Kirim",
    message: "Gratis ongkir otomatis untuk total pemesanan mulai Rp 150.000.",
    time: "15 menit lalu",
    unread: true,
  },
  {
    id: "notif-3",
    title: "Pizza Hangat dari Oven",
    message: "Semua pesanan disiapkan fresh saat dipesan dengan estimasi saji 15–25 menit.",
    time: "Hari ini",
    unread: false,
  },
];

const PROMO_DATA = {
  badge: "PAKET HEMAT HARI INI",
  title: "Paket Pesta Pizza House Hemat hingga 20%",
  description:
    "Cocok untuk dinikmati bersama teman atau keluarga. Berisi 1 Classic Pepperoni Pizza, 1 Creamy Carbonara, 1 Garlic Herb Bread, dan 2 Iced Lemon Mint Tea.",
  highlightPrice: 179000,
  originalPrice: 224000,
  image: "assets/images/combo-feast.jpg",
  targetCategory: "combo",
  featuredComboId: "combo-feast",
};

/**
 * Daftar Menu — edit nama, harga, kategori, deskripsi, atau gambar di sini.
 */
const MENU_ITEMS = [
  {
    id: "pizza-pepperoni",
    name: "Classic Pepperoni Pizza",
    category: "pizza",
    price: 79000,
    originalPrice: 89000,
    description:
      "Saus tomat segar, keju mozzarella leleh melimpah, daun basil, dan irisan pepperoni renyah di atas adonan tipis klasik.",
    image: "assets/images/hero-pepperoni.jpg",
    badge: "Terlaris",
    prepTime: "15-20 mnt",
    isPopular: true,
  },
  {
    id: "pizza-margherita",
    name: "Margherita Basilico",
    category: "pizza",
    price: 68000,
    originalPrice: null,
    description:
      "Perpaduan klasik saus tomat San Marzano, mozzarella lembut, daun basil segar, dan tetesan minyak zaitun.",
    image: "assets/images/pizza-margherita.jpg",
    badge: "Favorit",
    prepTime: "15 mnt",
    isPopular: true,
  },
  {
    id: "pizza-bbq-meat",
    name: "Smoky BBQ Beef & Mushroom",
    category: "pizza",
    price: 88000,
    originalPrice: 95000,
    description:
      "Daging sapi panggang saus BBQ asap, jamur tumis, bawang karamel, dan keju cheddar-mozzarella.",
    image: "assets/images/pizza-bbq-meat.jpg",
    badge: "Rekomendasi",
    prepTime: "18-22 mnt",
    isPopular: true,
  },
  {
    id: "pasta-carbonara",
    name: "Creamy Beef Carbonara",
    category: "pasta",
    price: 54000,
    originalPrice: null,
    description:
      "Spaghetti al dente bersalut saus krim parmesan gurih, potongan daging sapi asap renyah, dan lada hitam.",
    image: "assets/images/pasta-carbonara.jpg",
    badge: "Creamy",
    prepTime: "12-15 mnt",
    isPopular: true,
  },
  {
    id: "pasta-bolognese",
    name: "Classic Beef Bolognese",
    category: "pasta",
    price: 52000,
    originalPrice: null,
    description:
      "Spaghetti dengan saus ragu daging sapi cincang tomat rempah, parmesan parut, dan basil segar.",
    image: "assets/images/pasta-bolognese.jpg",
    badge: null,
    prepTime: "12-15 mnt",
    isPopular: true,
  },
  {
    id: "side-garlic-bread",
    name: "Garlic Herb Bread",
    category: "sides",
    price: 29000,
    originalPrice: null,
    description:
      "Roti panggang renyah beroles mentega bawang putih dan peterseli segar, hangat dan harum.",
    image: "assets/images/side-garlic-bread.jpg",
    badge: "Pendamping",
    prepTime: "8-10 mnt",
    isPopular: true,
  },
  {
    id: "side-chicken-wings",
    name: "Honey Glazed Crispy Wings",
    category: "sides",
    price: 45000,
    originalPrice: 49000,
    description:
      "Sayap ayam goreng renyah berbalut saus madu pedas manis dengan taburan wijen sangrai dan daun bawang.",
    image: "assets/images/side-chicken-wings.jpg",
    badge: "Favorit",
    prepTime: "12-15 mnt",
    isPopular: true,
  },
  {
    id: "drink-iced-tea",
    name: "Iced Lemon Mint Tea",
    category: "minuman",
    price: 24000,
    originalPrice: null,
    description:
      "Teh dingin menyegarkan dengan perasan jeruk nipis dan lemon segar serta daun mint.",
    image: "assets/images/drink-iced-tea.jpg",
    badge: "Segar",
    prepTime: "5 mnt",
    isPopular: true,
  },
  {
    id: "drink-choco-latte",
    name: "Iced Belgian Choco Latte",
    category: "minuman",
    price: 32000,
    originalPrice: null,
    description:
      "Cokelat Belgia pekat dipadukan dengan susu segar dingin, espresso lembut, dan taburan bubuk kakao.",
    image: "assets/images/drink-choco-latte.jpg",
    badge: null,
    prepTime: "5 mnt",
    isPopular: false,
  },
  {
    id: "combo-feast",
    name: "Paket Pesta Pizza House",
    category: "combo",
    price: 179000,
    originalPrice: 224000,
    description:
      "1 Classic Pepperoni Pizza + 1 Creamy Beef Carbonara + 1 Garlic Herb Bread + 2 Iced Lemon Mint Tea.",
    image: "assets/images/combo-feast.jpg",
    badge: "Hemat 20%",
    prepTime: "20-25 mnt",
    isPopular: true,
  },
  {
    id: "combo-duo",
    name: "Paket Duo Pepperoni & Mushroom",
    category: "combo",
    price: 125000,
    originalPrice: 149000,
    description:
      "1 Pepperoni & Mushroom Pizza + 1 Honey Glazed Crispy Wings + 1 Iced Belgian Choco Latte.",
    image: "assets/images/combo-duo.jpg",
    badge: "Paket Duo",
    prepTime: "18-22 mnt",
    isPopular: false,
  },
];
