import { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShoppingBag,
  Search,
  User,
  Heart,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Trash2,
  Check,
  Sparkles,
  Calendar,
  Clock,
  Upload,
  MapPin,
  Phone,
  Mail,
  Camera,
  MessageCircle,
  ArrowRight,
  Star,
  Gift,
  Cake,
  Coffee,
  ShieldCheck,
  Truck,
  Award,
  SlidersHorizontal,
  Eye,
  Info,
  CreditCard,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// 1. GOOGLE FONTS & GLOBAL EDITORIAL THEME INJECTION
// ============================================================================
const FontAndStyleInjector = () => {
  useEffect(() => {
    const linkId = 'mummas-bakery-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap';
      document.head.appendChild(link);
    }
    document.title = "Mumma's Bakery — Made with Mumma's Love | Luxury Patisserie";
  }, []);

  return (
    <style>{`
      :root {
        --bg-cream: #F8F3EB;
        --bg-offwhite: #FFFDF9;
        --color-choco: #4B3028;
        --color-beige: #D8C3A5;
        --color-blush: #EAD8D0;
        --color-espresso: #30221D;
      }
      body {
        background-color: #F8F3EB;
        color: #30221D;
        font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
      }
      .font-serif-editorial {
        font-family: 'Cormorant Garamond', Georgia, serif;
      }
      .font-sans-clean {
        font-family: 'DM Sans', sans-serif;
      }
      /* Subtle custom scrollbar */
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      ::-webkit-scrollbar-track {
        background: #F8F3EB;
      }
      ::-webkit-scrollbar-thumb {
        background: #D8C3A5;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: #4B3028;
      }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in {
        animation: fadeIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      @keyframes mummaStickerSpin {
        to { transform: rotate(360deg); }
      }
      .animate-sticker-spin {
        animation: mummaStickerSpin 18s linear infinite;
      }
      .cookie-crumb {
        position: fixed;
        z-index: 9999;
        pointer-events: none;
        border-radius: 40% 60% 55% 45%;
        animation: crumbPop 650ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      @keyframes crumbPop {
        to {
          opacity: 0;
          transform: translate(var(--tx), var(--ty)) scale(0.35) rotate(180deg);
        }
      }
      html.has-scroll-reveal [data-reveal] {
        opacity: 0;
        transition:
          opacity 900ms cubic-bezier(0.22, 1, 0.36, 1),
          transform 1100ms cubic-bezier(0.22, 1, 0.36, 1);
        transition-delay: var(--reveal-delay, 0ms);
        will-change: opacity, transform;
      }
      html.has-scroll-reveal [data-reveal='up'] {
        transform: translate3d(0, 48px, 0);
      }
      html.has-scroll-reveal [data-reveal='line'] {
        transform: translate3d(0, 112%, 0) skewY(4deg);
      }
      html.has-scroll-reveal [data-reveal].is-revealed {
        opacity: 1;
        transform: translate3d(0, 0, 0) skewY(0);
      }
      @keyframes bakeryRibbonScroll {
        to { transform: translate3d(-50%, 0, 0); }
      }
      .bakery-ribbon-track {
        animation: bakeryRibbonScroll 44s linear infinite;
        width: max-content;
        will-change: transform;
      }
      .bakery-ribbon:hover .bakery-ribbon-track,
      .bakery-ribbon:focus-within .bakery-ribbon-track {
        animation-play-state: paused;
      }
      @media (prefers-reduced-motion: reduce) {
        .animate-sticker-spin,
        .cookie-crumb {
          animation: none !important;
        }
        html.has-scroll-reveal [data-reveal] {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
        .bakery-ribbon-track {
          animation: none;
        }
      }
    `}</style>
  );
};

// ============================================================================
// 2. CURATED HIGH-RESOLUTION PATISSERIE & BAKERY IMAGERY + SAFE IMAGE COMPONENT
// ============================================================================
const IMAGES = {
  heroCake:
    'https://bernicebakery.com/cdn/shop/files/BERNICE_HeroCakeImage.jpg?v=1771967179&width=1920',
  catCustomCakes:
    'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  catHampers:
    'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
  catCoffee:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  catCheesecakes:
    'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80',
  catDryCakes:
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  catBakedGoods:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  // Product Photos
  belgianTruffleCake:
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  berryChantillyCake:
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  weddingTieredCake:
    'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
  pistachioRoseCake:
    'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=80',
  photoCelebrationCake:
    'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=80',
  biscoffCheesecake:
    'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80',
  blueberryCheesecake:
    'https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=900&q=80',
  newYorkCheesecake:
    'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&w=900&q=80',
  strawberryCheesecake:
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
  chocolateCheesecake:
    'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  almondTeaCake:
    'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
  marbleLoafCake:
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  spicedFruitCake:
    'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80',
  chocolateWalnutDry:
    'https://images.unsplash.com/photo-1605807646983-377bc5a76493?auto=format&fit=crop&w=900&q=80',
  seaSaltCookies:
    'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
  fudgeBrownies:
    'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  butterCroissants:
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
  sourdoughLoaf:
    'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=900&q=80',
  blueberryMuffins:
    'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=900&q=80',
  frenchPastries:
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
  festiveHamper:
    'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80',
  chocolateHamper:
    'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80',
  corporateHamper:
    'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=80',
  espressoBlend:
    'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80',
  coffeeCombo:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  storyBaker:
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1100&q=80',
  storyKitchen:
    'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1100&q=80'
};

// SafeImage with elegant warm-toned fallback if network slows down
const SafeImage = ({ src, alt, className = '', style = {}, loading = 'lazy', fetchPriority }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAD8D0]/60 text-[#4B3028] p-6 text-center ${className}`}
        style={style}
      >
        <span className="font-serif-editorial italic text-xl">Mumma&apos;s Bakery</span>
        <span className="text-[11px] uppercase tracking-widest mt-1 opacity-75">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
};

// ============================================================================
// 3. FORMATTERS & BRAND LOGO COMPONENT
// ============================================================================
const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

const BrandLogo = ({ light = false, size = 'md', onClick }) => {
  const textColor = light ? 'text-[#FFFDF9]' : 'text-[#30221D]';
  const subColor = light ? 'text-[#D8C3A5]' : 'text-[#4B3028]/80';
  const titleSize =
    size === 'lg'
      ? 'text-3xl sm:text-4xl'
      : size === 'sm'
      ? 'text-xl'
      : 'text-2xl sm:text-[26px]';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 text-left focus:outline-none"
      aria-label="Mumma's Bakery Home"
    >
      {/* Minimal artisanal wheat & whisk botanical crest */}
      <span
        className={`flex items-center justify-center w-8 h-8 border transition-colors duration-300 ${
          light
            ? 'border-[#D8C3A5]/50 text-[#D8C3A5] group-hover:bg-[#D8C3A5] group-hover:text-[#30221D]'
            : 'border-[#4B3028]/30 text-[#4B3028] group-hover:bg-[#4B3028] group-hover:text-[#FFFDF9]'
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.5">
          <path d="M12 3v18" />
          <path d="M12 7c-2.5 0-4-1.5-4-3.5 2 0 4 1.5 4 3.5Z" />
          <path d="M12 7c2.5 0 4-1.5 4-3.5-2 0-4 1.5-4 3.5Z" />
          <path d="M12 12c-3 0-4.5-1.5-4.5-3.5 2.2 0 4.5 1.5 4.5 3.5Z" />
          <path d="M12 12c3 0 4.5-1.5 4.5-3.5-2.2 0-4.5 1.5-4.5 3.5Z" />
          <path d="M9 21h6" />
        </svg>
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif-editorial font-semibold tracking-tight ${titleSize} ${textColor}`}
        >
          Mumma&apos;s Bakery
        </span>
        <span
          className={`text-[9px] uppercase tracking-[0.26em] mt-1 font-medium ${subColor}`}
        >
          Made with Mumma&apos;s Love
        </span>
      </div>
    </button>
  );
};

// ============================================================================
// 4. COMPLETE PRODUCT CATALOG & CATEGORY TAXONOMY
// ============================================================================
const CATEGORIES = [
  {
    id: 'Customised Cakes',
    title: 'Customised Cakes',
    tagline: 'Bespoke tiers crafted for milestones',
    image: IMAGES.catCustomCakes,
    subcategories: [
      'Birthday cakes',
      'Anniversary cakes',
      'Wedding cakes',
      'Designer cakes',
      'Theme-based cakes',
      'Photo cakes'
    ]
  },
  {
    id: 'Customised Hampers',
    title: 'Customised Hampers',
    tagline: 'Heirloom gift boxes & festive trunks',
    image: IMAGES.catHampers,
    subcategories: [
      'Birthday hampers',
      'Festive hampers',
      'Corporate gifting hampers',
      'Chocolate hampers',
      'Personalised gift boxes'
    ]
  },
  {
    id: 'Coffee Enthusiast',
    title: 'Coffee Enthusiast',
    tagline: 'Small-batch Chikmagalur roasts & pairings',
    image: IMAGES.catCoffee,
    subcategories: [
      'Coffee blends',
      'Coffee accompaniments',
      'Coffee gift boxes',
      'Coffee and bakery combos'
    ]
  },
  {
    id: 'Cheesecakes',
    title: 'Cheesecakes',
    tagline: 'Velvety slow-baked cream cheese classics',
    image: IMAGES.catCheesecakes,
    subcategories: [
      'Classic New York cheesecake',
      'Blueberry cheesecake',
      'Biscoff cheesecake',
      'Chocolate cheesecake',
      'Strawberry cheesecake'
    ]
  },
  {
    id: 'Dry Cakes',
    title: 'Dry Cakes',
    tagline: 'Fragrant tea-time loaves & heritage bakes',
    image: IMAGES.catDryCakes,
    subcategories: [
      'Tea cakes',
      'Loaf cakes',
      'Chocolate dry cakes',
      'Marble cakes',
      'Fruit cakes'
    ]
  },
  {
    id: 'Baked Goods',
    title: 'GuiLt-FrEE SnAcKs',
    tagline: 'Morning viennoiserie, cookies & sourdough',
    image: IMAGES.catBakedGoods,
    subcategories: [
      'Cookies',
      'Brownies',
      'Croissants',
      'Muffins',
      'Sourdough',
      'Artisan breads',
      'Pastries'
    ]
  }
];

const PRODUCTS = [
  // 1. Customised Cakes
  {
    id: 'cc-belgian-truffle',
    name: '70% Belgian Couverture Truffle Celebration Cake',
    category: 'Customised Cakes',
    subcategory: 'Birthday cakes',
    price: 1650,
    bestseller: true,
    popularity: 99,
    badge: 'Signature Bestseller',
    shortDesc: 'Three layers of moist dark cocoa sponge enrobed in silky single-origin ganache.',
    description:
      'Handcrafted to order using 70% Belgian dark couverture chocolate, cultured unsalted butter, and a whisper of espresso soak. Finished with hand-piped ganache rosettes and edible 24k gold leaf flakes.',
    images: [IMAGES.belgianTruffleCake, IMAGES.chocolateCheesecake, IMAGES.fudgeBrownies],
    variants: [
      { label: '500g (Serves 6)', price: 1650 },
      { label: '1 kg (Serves 12)', price: 3100 },
      { label: '2 kg (Serves 24)', price: 5900 }
    ],
    tastingNotes: ['70% Dark Couverture', 'Roasted Cocoa Nibs', 'Velvet Ganache'],
    dietary: '100% Eggless Available'
  },
  {
    id: 'cc-berry-chantilly',
    name: 'Madagascar Vanilla & Fresh Berry Chantilly Cake',
    category: 'Customised Cakes',
    subcategory: 'Anniversary cakes',
    price: 1850,
    bestseller: true,
    popularity: 96,
    badge: 'Anniversary Favourite',
    shortDesc: 'Bean-speckled vanilla chiffon layered with mascarpone cream and seasonal berries.',
    description:
      'An airy, cloud-soft sponge infused with whole Madagascar Bourbon vanilla pods, layered with whipped mascarpone chantilly and house-compote of Mahabaleshwar strawberries and blueberries.',
    images: [IMAGES.berryChantillyCake, IMAGES.strawberryCheesecake],
    variants: [
      { label: '500g (Serves 6)', price: 1850 },
      { label: '1 kg (Serves 12)', price: 3450 },
      { label: '2 kg (Serves 24)', price: 6600 }
    ],
    tastingNotes: ['Bourbon Vanilla Bean', 'Mascarpone Chantilly', 'Fresh Berries'],
    dietary: 'Eggless & Classic Options'
  },
  {
    id: 'cc-ivory-wedding',
    name: 'Ivory Botanical Two-Tier Heirloom Cake',
    category: 'Customised Cakes',
    subcategory: 'Wedding cakes',
    price: 6800,
    bestseller: false,
    popularity: 92,
    badge: 'Bespoke Tiered',
    shortDesc: 'Textured buttercream tiers adorned with pressed organic botanicals and gold leaf.',
    description:
      'Designed for intimate weddings and milestone engagements. Hand-troweled Swiss meringue buttercream over alternating tiers of Hazelnut Praline and White Chocolate Raspberry.',
    images: [IMAGES.weddingTieredCake, IMAGES.berryChantillyCake],
    variants: [
      { label: '2.5 kg Two-Tier', price: 6800 },
      { label: '4 kg Two-Tier', price: 10500 }
    ],
    tastingNotes: ['Hazelnut Praline', 'Swiss Meringue', 'Pressed Edible Florals'],
    dietary: 'Custom Flavour Tiers'
  },
  {
    id: 'cc-pistachio-rose',
    name: 'Iranian Pistachio, Rosewater & Cardamom Designer Cake',
    category: 'Customised Cakes',
    subcategory: 'Designer cakes',
    price: 2100,
    bestseller: false,
    popularity: 94,
    badge: 'Chef Special',
    shortDesc: 'Roasted green pistachio sponge with Kannauj rosewater cream and saffron threads.',
    description:
      'A poetic tribute to Indian celebratory flavours interpreted through French patisserie technique. Stone-ground Iranian pistachios folded into almond sponge with delicate rose-mascarpone frosting.',
    images: [IMAGES.pistachioRoseCake, IMAGES.weddingTieredCake],
    variants: [
      { label: '500g', price: 2100 },
      { label: '1 kg', price: 3950 }
    ],
    tastingNotes: ['Iranian Pistachio', 'Kannauj Rosewater', 'Kashmiri Saffron'],
    dietary: '100% Eggless'
  },
  {
    id: 'cc-theme-studio',
    name: 'Whimsical Storybook Hand-Painted Theme Cake',
    category: 'Customised Cakes',
    subcategory: 'Theme-based cakes',
    price: 2450,
    bestseller: false,
    popularity: 88,
    badge: 'Custom Theme',
    shortDesc: 'Hand-sculpted fondant keepsakes and watercolour palette knife artistry.',
    description:
      'Tailored for milestone birthdays, baby showers, and themed celebrations. Choose your colour palette and motif while our pastry artists craft edible sculptures in-house.',
    images: [IMAGES.photoCelebrationCake, IMAGES.pistachioRoseCake],
    variants: [
      { label: '1 kg', price: 2450 },
      { label: '1.5 kg', price: 3600 },
      { label: '2 kg', price: 4700 }
    ],
    tastingNotes: ['Belgian Chocolate / Vanilla', 'Hand-Sculpted Toppers', 'Low-Sugar Fondant'],
    dietary: '100% Eggless Available'
  },
  {
    id: 'cc-edible-photo',
    name: 'Vintage Frame Edible Sugar-Sheet Photo Cake',
    category: 'Customised Cakes',
    subcategory: 'Photo cakes',
    price: 1750,
    bestseller: false,
    popularity: 85,
    badge: 'Personalised Print',
    shortDesc: 'High-definition archival edible ink print framed in piped vintage buttercream.',
    description:
      'Your cherished photograph printed on European vanilla sugar sheet with food-grade botanical inks, bordered by delicate lambeth piping in warm ivory and blush.',
    images: [IMAGES.photoCelebrationCake, IMAGES.berryChantillyCake],
    variants: [
      { label: '500g', price: 1750 },
      { label: '1 kg', price: 3200 }
    ],
    tastingNotes: ['European Sugar Sheet', 'Lambeth Piping', 'Choice of 4 Fillings'],
    dietary: '100% Eggless Available'
  },

  // 2. Cheesecakes
  {
    id: 'ch-biscoff',
    name: 'Caramelised Lotus Biscoff Baked Cheesecake',
    category: 'Cheesecakes',
    subcategory: 'Biscoff cheesecake',
    price: 1450,
    bestseller: true,
    popularity: 98,
    badge: 'Most Loved',
    shortDesc: 'Spiced speculoos biscuit crust, velvety cream cheese, and warm Biscoff glaze.',
    description:
      'Slow-baked in a water bath for an ultra-creamy, crack-free texture on a toasted caramelized biscuit base, crowned with melted Belgian speculoos spread and biscuit crumble.',
    images: [IMAGES.biscoffCheesecake, IMAGES.newYorkCheesecake],
    variants: [
      { label: '500g (6 inch)', price: 1450 },
      { label: '1 kg (8 inch)', price: 2750 },
      { label: 'Bento Slice Box (2 pcs)', price: 620 }
    ],
    tastingNotes: ['Caramelised Speculoos', 'Aged Cream Cheese', 'Cinnamon Crunch'],
    dietary: '100% Eggless'
  },
  {
    id: 'ch-blueberry',
    name: 'Wild Blueberry Compote Baked Cheesecake',
    category: 'Cheesecakes',
    subcategory: 'Blueberry cheesecake',
    price: 1380,
    bestseller: true,
    popularity: 95,
    badge: 'House Classic',
    shortDesc: 'Silky vanilla-bean cheesecake topped with glossy lemon-kissed wild blueberries.',
    description:
      'A crisp honey-oat digestive crust supporting a dense, cloud-like cream cheese filling, finished generously with whole wild blueberries simmered with organic lemon zest.',
    images: [IMAGES.blueberryCheesecake, IMAGES.newYorkCheesecake],
    variants: [
      { label: '500g (6 inch)', price: 1380 },
      { label: '1 kg (8 inch)', price: 2600 },
      { label: 'Bento Slice Box (2 pcs)', price: 590 }
    ],
    tastingNotes: ['Wild Blueberries', 'Tahitian Vanilla', 'Buttery Oat Crust'],
    dietary: '100% Eggless'
  },
  {
    id: 'ch-new-york',
    name: 'Classic New York Vanilla Bean Cheesecake',
    category: 'Cheesecakes',
    subcategory: 'Classic New York cheesecake',
    price: 1290,
    bestseller: false,
    popularity: 90,
    badge: 'Timeless',
    shortDesc: 'Pure, unadulterated New York-style richness with sour cream glaze.',
    description:
      'Baked low and slow with artisanal cream cheese, cultured sour cream, and fragrant vanilla bean paste over a golden brown-butter biscuit base.',
    images: [IMAGES.newYorkCheesecake, IMAGES.blueberryCheesecake],
    variants: [
      { label: '500g (6 inch)', price: 1290 },
      { label: '1 kg (8 inch)', price: 2450 }
    ],
    tastingNotes: ['Cultured Sour Cream', 'Brown Butter Base', 'Pure Vanilla'],
    dietary: '100% Eggless'
  },
  {
    id: 'ch-chocolate',
    name: 'Belgian Dark Chocolate Hazelnut Cheesecake',
    category: 'Cheesecakes',
    subcategory: 'Chocolate cheesecake',
    price: 1520,
    bestseller: false,
    popularity: 91,
    badge: 'Decadent',
    shortDesc: 'Cocoa sable crust with dark chocolate cream cheese and roasted Piedmont hazelnuts.',
    description:
      'Where a chocolate truffle meets a baked cheesecake. Rich 64% dark chocolate folded into velvety cream cheese, finished with dark ganache drip and toasted hazelnuts.',
    images: [IMAGES.chocolateCheesecake, IMAGES.belgianTruffleCake],
    variants: [
      { label: '500g (6 inch)', price: 1520 },
      { label: '1 kg (8 inch)', price: 2850 }
    ],
    tastingNotes: ['64% Dark Chocolate', 'Roasted Hazelnuts', 'Cocoa Sablé'],
    dietary: '100% Eggless'
  },
  {
    id: 'ch-strawberry',
    name: 'Fresh Strawberry & White Chocolate Cheesecake',
    category: 'Cheesecakes',
    subcategory: 'Strawberry cheesecake',
    price: 1420,
    bestseller: false,
    popularity: 89,
    badge: 'Seasonal',
    shortDesc: 'Silky white chocolate cheesecake crowned with glazed fresh strawberries.',
    description:
      'Delicate Belgian white chocolate swirled into our signature cream cheese batter, topped with hand-halved fresh strawberries and a blush rose glaze.',
    images: [IMAGES.strawberryCheesecake, IMAGES.berryChantillyCake],
    variants: [
      { label: '500g (6 inch)', price: 1420 },
      { label: '1 kg (8 inch)', price: 2680 }
    ],
    tastingNotes: ['Belgian White Chocolate', 'Fresh Strawberries', 'Almond Biscuit'],
    dietary: '100% Eggless'
  },

  // 3. Dry Cakes
  {
    id: 'dc-almond-tea',
    name: 'Toasted Almond & Orange Blossom Tea Cake',
    category: 'Dry Cakes',
    subcategory: 'Tea cakes',
    price: 680,
    bestseller: true,
    popularity: 94,
    badge: 'Tea-Time Icon',
    shortDesc: 'Tender brown-butter almond crumb scented with Seville orange zest and flaked almonds.',
    description:
      'Inspired by Mumma’s afternoon tea rituals. Made with blanched almond meal, cultured butter, and fresh orange zest, baked to a golden dome with toasted almond slivers.',
    images: [IMAGES.almondTeaCake, IMAGES.spicedFruitCake],
    variants: [
      { label: '450g Loaf', price: 680 },
      { label: '850g Gift Loaf', price: 1250 }
    ],
    tastingNotes: ['Toasted Almonds', 'Orange Zest', 'Cultured Brown Butter'],
    dietary: '100% Eggless'
  },
  {
    id: 'dc-marble-loaf',
    name: 'Espresso & Vanilla Swirl Marble Loaf Cake',
    category: 'Dry Cakes',
    subcategory: 'Marble cakes',
    price: 650,
    bestseller: false,
    popularity: 88,
    badge: 'Artisan Loaf',
    shortDesc: 'Hand-marbled ribbons of dark Dutch cocoa and Madagascar vanilla pound cake.',
    description:
      'Every slice reveals a unique ribbon of intense Dutch-processed cocoa and aromatic vanilla butter cake, finished with a crisp dark chocolate glaze.',
    images: [IMAGES.marbleLoafCake, IMAGES.almondTeaCake],
    variants: [
      { label: '450g Loaf', price: 650 },
      { label: '850g Gift Loaf', price: 1190 }
    ],
    tastingNotes: ['Dutch Cocoa', 'Vanilla Bean', 'Crisp Chocolate Glaze'],
    dietary: '100% Eggless'
  },
  {
    id: 'dc-chocolate-walnut',
    name: 'Belgian Chocolate & Kashmiri Walnut Dry Cake',
    category: 'Dry Cakes',
    subcategory: 'Chocolate dry cakes',
    price: 740,
    bestseller: false,
    popularity: 91,
    badge: 'Rich & Nutty',
    shortDesc: 'Dense, velvety dark chocolate loaf studded with slow-roasted Kashmiri walnuts.',
    description:
      'Crafted for pure chocolate purists who appreciate a crumb that pairs effortlessly with evening filter coffee or masala chai.',
    images: [IMAGES.chocolateWalnutDry, IMAGES.fudgeBrownies],
    variants: [
      { label: '450g Loaf', price: 740 },
      { label: '850g Gift Loaf', price: 1380 }
    ],
    tastingNotes: ['Kashmiri Walnuts', 'Belgian Cocoa', 'Demerara Sugar'],
    dietary: '100% Eggless'
  },
  {
    id: 'dc-heritage-fruit',
    name: 'Spiced Orchard Fruit & Nut Heritage Loaf',
    category: 'Dry Cakes',
    subcategory: 'Fruit cakes',
    price: 790,
    bestseller: false,
    popularity: 87,
    badge: 'Heirloom Recipe',
    shortDesc: 'Figs, cranberries, apricots, and pecans macerated in spiced orange juice.',
    description:
      'An alcohol-free heirloom fruit cake steeped in fresh citrus juice, Ceylon cinnamon, nutmeg, and roasted pecans for a deeply aromatic, moist crumb.',
    images: [IMAGES.spicedFruitCake, IMAGES.almondTeaCake],
    variants: [
      { label: '500g Tin', price: 790 },
      { label: '900g Keepsake Tin', price: 1480 }
    ],
    tastingNotes: ['Turkish Figs', 'Ceylon Cinnamon', 'Toasted Pecans'],
    dietary: '100% Eggless • Alcohol-Free'
  },

  // 4. Baked Goods
  {
    id: 'bg-seasalt-cookies',
    name: 'Brown Butter & Maldon Sea-Salt Choc Chip Cookies (Box of 6)',
    category: 'Baked Goods',
    subcategory: 'Cookies',
    price: 540,
    bestseller: true,
    popularity: 97,
    badge: 'Cult Favourite',
    shortDesc: 'Crisp caramelised edges, gooey 60% dark chocolate chunks, and flaky sea salt.',
    description:
      'Rested for 36 hours before baking to develop deep toffee notes. Hand-scooped with hand-chopped Belgian chocolate couverture chunks and finished with Maldon sea salt flakes.',
    images: [IMAGES.seaSaltCookies, IMAGES.fudgeBrownies],
    variants: [
      { label: 'Box of 6', price: 540 },
      { label: 'Box of 12', price: 990 }
    ],
    tastingNotes: ['Nutty Brown Butter', '60% Chocolate Chunks', 'Maldon Sea Salt'],
    dietary: '100% Eggless'
  },
  {
    id: 'bg-fudge-brownies',
    name: 'Crinkle-Top Belgian Fudge Brownies (Box of 6)',
    category: 'Baked Goods',
    subcategory: 'Brownies',
    price: 620,
    bestseller: true,
    popularity: 96,
    badge: 'Bestseller',
    shortDesc: 'Paper-thin glossy crinkle top giving way to an intensely fudgy dark chocolate center.',
    description:
      'Baked with melted 70% dark chocolate and cultured butter for a truffle-like density. Includes an assortment of Classic Dark, Roasted Hazelnut, and Salted Caramel swirls.',
    images: [IMAGES.fudgeBrownies, IMAGES.chocolateWalnutDry],
    variants: [
      { label: 'Box of 6', price: 620 },
      { label: 'Box of 12', price: 1150 }
    ],
    tastingNotes: ['70% Couverture', 'Flaky Sea Salt', 'Fudgy Crumb'],
    dietary: '100% Eggless'
  },
  {
    id: 'bg-butter-croissants',
    name: '27-Layer Cultured Butter French Croissants (Box of 4)',
    category: 'Baked Goods',
    subcategory: 'Croissants',
    price: 580,
    bestseller: false,
    popularity: 92,
    badge: 'Morning Bake',
    shortDesc: 'Honeycomb-crumbed, shatteringly crisp laminated pastry made with cultured butter.',
    description:
      'Laminated over three days in a temperature-controlled pastry room using 84% butterfat cultured butter for delicate, audible flakiness.',
    images: [IMAGES.butterCroissants, IMAGES.frenchPastries],
    variants: [
      { label: 'Classic Butter (4 pcs)', price: 580 },
      { label: 'Pain au Chocolat (4 pcs)', price: 680 },
      { label: 'Almond Frangipane (4 pcs)', price: 740 }
    ],
    tastingNotes: ['84% Cultured Butter', 'Honeycomb Crumb', 'Golden Crust'],
    dietary: 'Freshly Baked Morning Batch'
  },
  {
    id: 'bg-sourdough',
    name: '36-Hour Fermented Country Sourdough Boule',
    category: 'Baked Goods',
    subcategory: 'Sourdough',
    price: 360,
    bestseller: false,
    popularity: 89,
    badge: 'Wild Levain',
    shortDesc: 'Blistered mahogany crust with a tender, mildly tangy open crumb.',
    description:
      'Naturally leavened with Mumma’s 9-year-old wild starter using stone-milled whole wheat and unbleached organic bread flour, filtered water, and Himalayan pink salt.',
    images: [IMAGES.sourdoughLoaf, IMAGES.butterCroissants],
    variants: [
      { label: 'Classic Country (650g)', price: 360 },
      { label: 'Roasted Garlic & Rosemary (650g)', price: 420 },
      { label: 'Kalamata Olive & Thyme (650g)', price: 440 }
    ],
    tastingNotes: ['Wild Fermentation', 'Stone-Milled Grain', 'Blistered Crust'],
    dietary: 'Vegan • Zero Commercial Yeast'
  },
  {
    id: 'bg-muffins',
    name: 'Streusel-Topped Blueberry & Lemon Muffins (Box of 4)',
    category: 'Baked Goods',
    subcategory: 'Muffins',
    price: 490,
    bestseller: false,
    popularity: 86,
    badge: 'Breakfast Bake',
    shortDesc: 'Domed buttermilk muffins bursting with juicy berries and cinnamon-oat crumble.',
    description:
      'Baked fresh each morning with yogurt buttermilk, fresh lemon oil, plump blueberries, and a crisp brown-sugar oat streusel crown.',
    images: [IMAGES.blueberryMuffins, IMAGES.almondTeaCake],
    variants: [
      { label: 'Box of 4', price: 490 },
      { label: 'Box of 8', price: 920 }
    ],
    tastingNotes: ['Oat Streusel', 'Lemon Zest', 'Bursting Berries'],
    dietary: '100% Eggless'
  },
  {
    id: 'bg-pastries',
    name: 'Assorted Parisian Entremets & Tartlets (Box of 4)',
    category: 'Baked Goods',
    subcategory: 'Pastries',
    price: 840,
    bestseller: false,
    popularity: 90,
    badge: 'Patisserie Box',
    shortDesc: 'Hazelnut Paris-Brest, Dark Chocolate Tart, Berry Mille-Feuille & Lemon Meringue.',
    description:
      'A curated tasting quartet from our patisserie counter showcasing crisp pâte sucrée, praline mousseline, and seasonal fruit glazes.',
    images: [IMAGES.frenchPastries, IMAGES.berryChantillyCake],
    variants: [
      { label: 'Tasting Quartet (4 pcs)', price: 840 },
      { label: 'Soirée Platter (8 pcs)', price: 1580 }
    ],
    tastingNotes: ['Praline Mousseline', 'Pâte Sucrée', 'Seasonal Glaze'],
    dietary: 'Eggless Selection Available'
  },

  // 5. Customised Hampers
  {
    id: 'hm-signature-celebration',
    name: 'The Mumma’s Signature Keepsake Celebration Hamper',
    category: 'Customised Hampers',
    subcategory: 'Festive hampers',
    price: 2450,
    bestseller: true,
    popularity: 97,
    badge: 'Gifting Bestseller',
    shortDesc: 'Linen-bound heirloom box with Almond Tea Cake, Sea-Salt Cookies, Brownies & Roast Coffee.',
    description:
      'Presented in our signature cream linen-textured keepsake box tied with grosgrain ribbon and a wax-sealed personalised card. Curated for weddings, festivals, and heartfelt thank-yous.',
    images: [IMAGES.festiveHamper, IMAGES.chocolateHamper],
    variants: [
      { label: 'Classic Trunk (5 Delicacies)', price: 2450 },
      { label: 'Grand Heirloom Trunk (8 Delicacies)', price: 3950 }
    ],
    tastingNotes: ['Almond Tea Cake', 'Sea-Salt Cookies', 'Artisan Coffee & Dragees'],
    dietary: '100% Eggless • Custom Card Included'
  },
  {
    id: 'hm-couverture-chocolate',
    name: 'Velvet Couverture & Praline Chocolate Hamper',
    category: 'Customised Hampers',
    subcategory: 'Chocolate hampers',
    price: 1980,
    bestseller: false,
    popularity: 93,
    badge: 'Luxury Chocolate',
    shortDesc: 'Hand-tempered bonbons, roasted almond rocks, fudge brownies & hot chocolate spoons.',
    description:
      'An indulgent treasure trove for chocolate connoisseurs featuring single-origin truffles, sea-salt caramel barks, and Belgian dark chocolate brownies.',
    images: [IMAGES.chocolateHamper, IMAGES.festiveHamper],
    variants: [
      { label: 'Medium Box (16 pcs + Bakes)', price: 1980 },
      { label: 'Royal Box (32 pcs + Bakes)', price: 3400 }
    ],
    tastingNotes: ['Single-Origin Bonbons', 'Almond Rochers', 'Hot Chocolate Bombs'],
    dietary: '100% Eggless'
  },
  {
    id: 'hm-corporate-bespoke',
    name: 'Executive Bespoke Corporate Gifting Trunk',
    category: 'Customised Hampers',
    subcategory: 'Corporate gifting hampers',
    price: 1650,
    bestseller: false,
    popularity: 88,
    badge: 'Bulk & Custom Branding',
    shortDesc: 'Curated artisanal bakes, estate coffee tin, spiced nuts & custom monogram sleeve.',
    description:
      'Elevate corporate milestones and client appreciation with custom-branded belly bands, personalized note cards, and travel-friendly artisanal patisserie.',
    images: [IMAGES.corporateHamper, IMAGES.festiveHamper],
    variants: [
      { label: 'Single Executive Box', price: 1650 },
      { label: 'Pack of 5 Executive Boxes', price: 7800 }
    ],
    tastingNotes: ['Estate Roast Tin', 'Spiced Pecans', 'Artisanal Biscotti'],
    dietary: '100% Eggless • Custom Sleeve'
  },

  // 6. Coffee Enthusiast
  {
    id: 'cf-estate-blend',
    name: 'Baba Budangiri Single-Estate Velvet Roast (250g)',
    category: 'Coffee Enthusiast',
    subcategory: 'Coffee blends',
    price: 560,
    bestseller: false,
    popularity: 91,
    badge: 'Small-Batch Roast',
    shortDesc: 'Medium-dark Arabica with tasting notes of dark chocolate, toasted hazelnut, and jaggery.',
    description:
      'Shade-grown at 4,800 ft in Chikmagalur and roasted weekly in small batches specifically to complement Mumma’s cakes, croissants, and tea loaves.',
    images: [IMAGES.espressoBlend, IMAGES.coffeeCombo],
    variants: [
      { label: 'Whole Beans (250g)', price: 560 },
      { label: 'Espresso Grind (250g)', price: 560 },
      { label: 'Pour-Over / French Press (250g)', price: 560 }
    ],
    tastingNotes: ['Dark Chocolate', 'Toasted Hazelnut', 'Caramelised Jaggery'],
    dietary: '100% Single-Origin Arabica'
  },
  {
    id: 'cf-patisserie-combo',
    name: 'Morning Patisserie & Pour-Over Coffee Pairing Box',
    category: 'Coffee Enthusiast',
    subcategory: 'Coffee and bakery combos',
    price: 1120,
    bestseller: false,
    popularity: 92,
    badge: 'Curated Pairing',
    shortDesc: '250g Estate Roast + 2 Butter Croissants + 4 Almond Biscotti + 2 Fudge Brownies.',
    description:
      'Everything needed for a slow Sunday morning café experience at home. Freshly roasted coffee paired with crisp almond cantucci, laminated croissants, and brownies.',
    images: [IMAGES.coffeeCombo, IMAGES.espressoBlend],
    variants: [
      { label: 'For Two Box', price: 1120 },
      { label: 'Weekend Brunch Box (Serves 4)', price: 1950 }
    ],
    tastingNotes: ['Velvet Arabica', 'Almond Cantucci', 'Cultured Croissants'],
    dietary: 'Freshly Packed to Order'
  }
];

const PRODUCTS_PER_BATCH = 8;
const INGREDIENT_CALLOUT_POSITIONS = [
  'top-[18%] left-[7%] -rotate-6',
  'top-[36%] right-[6%] rotate-6',
  'bottom-[18%] left-[14%] rotate-3'
];

const spawnCookieCrumbs = (event) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const bounds = event.currentTarget.getBoundingClientRect();
  const originX = event.clientX || bounds.left + bounds.width / 2;
  const originY = event.clientY || bounds.top + bounds.height / 2;
  const colors = ['#4B3028', '#D69B4C', '#EAD8D0', '#8C583A', '#D8C3A5'];

  for (let index = 0; index < 12; index += 1) {
    const crumb = document.createElement('span');
    const angle = (Math.PI * 2 * index) / 12 + (Math.random() - 0.5) * 0.5;
    const distance = 42 + Math.random() * 58;
    const size = 5 + Math.random() * 6;

    crumb.className = 'cookie-crumb';
    crumb.setAttribute('aria-hidden', 'true');
    crumb.style.left = `${originX}px`;
    crumb.style.top = `${originY}px`;
    crumb.style.width = `${size}px`;
    crumb.style.height = `${size}px`;
    crumb.style.backgroundColor = colors[index % colors.length];
    crumb.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    crumb.style.setProperty('--ty', `${Math.sin(angle) * distance - 18}px`);

    document.body.appendChild(crumb);
    window.setTimeout(() => crumb.remove(), 680);
  }
};

const RotatingBakerySticker = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#4B3028] bg-[#EAD8D0] text-[#30221D] shadow-[4px_4px_0px_#4B3028] transition-transform duration-300 hover:scale-105 sm:h-28 sm:w-28"
    aria-label="Order fresh bakes"
  >
    <svg viewBox="0 0 120 120" className="absolute inset-0 box-border h-full w-full p-1.5 animate-sticker-spin group-hover:[animation-play-state:paused]">
      <defs>
        <path
          id="mumma-bakery-sticker-circle"
          d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
        />
      </defs>
      <text className="fill-[#4B3028] text-[10px] font-bold uppercase tracking-[0.16em]">
        <textPath href="#mumma-bakery-sticker-circle" startOffset="0%">
          • BAKED FRESH DAILY • MUMMA&apos;S LOVE
        </textPath>
      </text>
    </svg>
    <span className="absolute text-center font-serif-editorial text-sm font-bold leading-tight">
      ORDER
      <br />
      FRESH
    </span>
  </button>
);

// ============================================================================
// 5. REUSABLE PRODUCT CARD COMPONENT
// ============================================================================
const ProductCard = ({
  product,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  isWishlisted,
  onToggleWishlist
}) => {
  const [quantity, setQuantity] = useState(1);
  const defaultVariant = product.variants[0];

  return (
      <div
        data-reveal="up"
        data-reveal-key={`product-${product.id}`}
        className="group flex flex-col rounded-t-[136px] rounded-b-lg border border-[#D8C3A5]/75 bg-[#FFFDF9] p-2.5 transition-all duration-500 hover:-translate-y-1 hover:border-[#4B3028]/50 hover:shadow-[5px_5px_0px_rgba(75,48,40,0.22)] motion-reduce:transform-none"
      >
      {/* Image Container */}
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[126px] rounded-b-md border border-[#D8C3A5]/50 bg-[#F3ECE1]">
        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="block w-full h-full text-left focus:outline-none"
        >
          <div className="relative h-full w-full overflow-hidden">
            <SafeImage
              src={product.images[0]}
              alt={product.name}
              className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none ${
                product.images[1] ? 'group-hover:opacity-0 group-focus-within:opacity-0' : ''
              }`}
            />

            {product.images[1] && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
              >
                <SafeImage
                  src={product.images[1]}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
            )}

            {product.tastingNotes?.slice(0, 3).map((note, index) => (
              <span
                key={note}
                aria-hidden="true"
                className={`pointer-events-none absolute z-20 max-w-[48%] scale-0 border border-[#D8C3A5]/70 bg-[#FFFDF9]/95 px-2.5 py-1 text-center text-[9px] uppercase leading-tight tracking-[0.1em] text-[#30221D] opacity-0 shadow-sm transition-all duration-700 ease-[cubic-bezier(0.28,0.71,0,0.98)] group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:transition-none motion-reduce:duration-0 ${INGREDIENT_CALLOUT_POSITIONS[index]}`}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                {note}
              </span>
            ))}
          </div>
        </button>

        {/* Top Left Editorial Badge */}
        {product.badge && (
          <span className="absolute bottom-3 left-3 rounded-full border border-[#4B3028]/70 bg-[#4B3028] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FFFDF9]">
            {product.badge}
          </span>
        )}

        {/* Top Right Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            spawnCookieCrumbs(e);
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute right-3 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#4B3028]/70 bg-[#FFFDF9]/95 text-[#30221D] transition-transform hover:scale-110"
        >
          <Heart
            className={`w-4 h-4 transition-transform active:scale-90 ${
              isWishlisted ? 'fill-[#8B3A3A] text-[#8B3A3A]' : ''
            }`}
          />
        </button>

        {/* Subtle Hover Quick View Bar */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex gap-2 bg-gradient-to-t from-[#30221D]/60 via-[#30221D]/20 to-transparent pt-8">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 px-3 bg-[#FFFDF9]/95 text-[#30221D] text-[11px] uppercase tracking-[0.15em] font-medium flex items-center justify-center gap-1.5 hover:bg-[#EAD8D0] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col px-2.5 pt-4">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#4B3028]/80">
          <span>{product.subcategory}</span>
          <span>{formatINR(defaultVariant.price)}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="text-left focus:outline-none"
        >
          <h3 className="font-serif-editorial text-xl font-semibold leading-snug text-[#30221D] transition-colors group-hover:text-[#4B3028] line-clamp-2">
            {product.name}
          </h3>
        </button>

        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#30221D]/70 line-clamp-2">
          {product.shortDesc}
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-[#D8C3A5]/45 pt-3">
          <div className="inline-flex items-center rounded-full border border-[#4B3028]/70 bg-[#F8F3EB] px-1.5 py-1">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              className="p-1 text-[#30221D] hover:opacity-70"
              aria-label={`Decrease ${product.name} quantity`}
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="px-2 text-xs font-semibold text-[#30221D]" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((current) => current + 1)}
              className="p-1 text-[#30221D] hover:opacity-70"
              aria-label={`Increase ${product.name} quantity`}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={(event) => {
              spawnCookieCrumbs(event);
              onAddToCart({
                productId: product.id,
                name: product.name,
                image: product.images[0],
                variant: defaultVariant.label,
                price: defaultVariant.price,
                quantity
              });
            }}
            className="flex-1 rounded-full border border-[#4B3028] bg-[#EAD8D0] px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider text-[#30221D] shadow-[2px_2px_0px_#4B3028] transition-all hover:bg-[#DFC4BA] active:translate-x-px active:translate-y-px active:shadow-none sm:text-[11px]"
          >
            Add · {formatINR(defaultVariant.price * quantity)}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation & View State
  const [activePage, setActivePage] = useState('home'); // 'home' | 'shop' | 'custom-cakes' | 'hampers' | 'story' | 'contact' | 'product' | 'checkout'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Shop Filtering & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [visibleProductCount, setVisibleProductCount] = useState(PRODUCTS_PER_BATCH);
  const loadMoreRef = useRef(null);

  // Cart, Wishlist & Drawers State
  const [cart, setCart] = useState([
    {
      cartKey: 'cc-belgian-truffle__500g (Serves 6)',
      productId: 'cc-belgian-truffle',
      name: '70% Belgian Couverture Truffle Celebration Cake',
      image: IMAGES.belgianTruffleCake,
      variant: '500g (Serves 6)',
      price: 1650,
      quantity: 1
    },
    {
      cartKey: 'bg-seasalt-cookies__Box of 6',
      productId: 'bg-seasalt-cookies',
      name: 'Brown Butter & Maldon Sea-Salt Choc Chip Cookies (Box of 6)',
      image: IMAGES.seaSaltCookies,
      variant: 'Box of 6',
      price: 540,
      quantity: 1
    }
  ]);
  const [wishlist, setWishlist] = useState(['ch-biscoff', 'hm-signature-celebration']);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [legalModal, setLegalModal] = useState(null); // 'privacy' | 'terms' | null
  const [toastMessage, setToastMessage] = useState(null);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  // Sticky Header Scroll Elevation
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const revealedKeys = new Set();
    const observedNodes = new WeakSet();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          const revealKey = entry.target.dataset.revealKey;
          if (revealKey) revealedKeys.add(revealKey);
          observedNodes.delete(entry.target);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
    );

    const observeRevealNode = (node) => {
      if (!(node instanceof Element) || !node.matches('[data-reveal]')) return;
      const revealKey = node.dataset.revealKey;
      if (node.classList.contains('is-revealed') || (revealKey && revealedKeys.has(revealKey))) {
        node.classList.add('is-revealed');
        return;
      }
      if (!observedNodes.has(node)) {
        observedNodes.add(node);
        revealObserver.observe(node);
      }
    };

    const scanNode = (node) => {
      if (!(node instanceof Element)) return;
      observeRevealNode(node);
      node.querySelectorAll('[data-reveal]').forEach(observeRevealNode);
    };

    document.documentElement.classList.add('has-scroll-reveal');
    scanNode(document.body);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => mutation.addedNodes.forEach(scanNode));
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      revealObserver.disconnect();
      document.documentElement.classList.remove('has-scroll-reveal');
    };
  }, []);

  // Scroll to top on page transition
  const navigateTo = (page, options = {}) => {
    setActivePage(page);
    if (page === 'shop') setVisibleProductCount(PRODUCTS_PER_BATCH);
    if (options.category !== undefined) {
      setSelectedCategory(options.category);
      setSelectedSubcategory(options.subcategory || 'All');
    }
    if (options.product) {
      setSelectedProduct(options.product);
    }
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Cart Actions
  const handleAddToCart = (item) => {
    const customSuffix = item.customDetails ? `__${JSON.stringify(item.customDetails)}` : '';
    const cartKey = `${item.productId}__${item.variant}${customSuffix}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartKey === cartKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + (item.quantity || 1)
        };
        return updated;
      }
      return [...prev, { ...item, cartKey, quantity: item.quantity || 1 }];
    });

    setIsCartOpen(true);
    triggerToast(`Added "${item.name}" to your bag`);
  };

  const updateCartQuantity = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        triggerToast('Removed from your saved favourites');
        return prev.filter((id) => id !== productId);
      } else {
        triggerToast("Saved to your Mumma's Bakery wishlist");
        return [...prev, productId];
      }
    });
  };

  // Cart Totals
  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );
  const discountAmount = appliedPromo === 'MUMMA10' ? Math.round(cartSubtotal * 0.1) : 0;
  const freeShippingThreshold = 1499;
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= freeShippingThreshold ? 0 : 120;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  // Filtered Products for Shop Page
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedSubcategory !== 'All') {
      list = list.filter((p) => p.subcategory === selectedSubcategory);
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popularity') {
      list.sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [selectedCategory, selectedSubcategory, searchQuery, sortBy]);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (
      activePage !== 'shop' ||
      !sentinel ||
      visibleProductCount >= filteredProducts.length ||
      !('IntersectionObserver' in window)
    ) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.unobserve(sentinel);
          setVisibleProductCount((count) =>
            Math.min(count + PRODUCTS_PER_BATCH, filteredProducts.length)
          );
        }
      },
      { rootMargin: '480px 0px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [activePage, filteredProducts.length, visibleProductCount]);

  const loadMoreProducts = () => {
    setVisibleProductCount((count) => Math.min(count + PRODUCTS_PER_BATCH, filteredProducts.length));
  };

  const bestsellers = useMemo(() => PRODUCTS.filter((p) => p.bestseller).slice(0, 8), []);

  // ==========================================================================
  // 7. HEADER & ANNOUNCEMENT BAR
  // ==========================================================================
  const Header = () => {
    const navLinks = [
      { label: 'Home', page: 'home' },
      { label: 'Shop', page: 'shop', category: 'All' },
      { label: 'Customised Cakes', page: 'custom-cakes' },
      { label: 'Hampers', page: 'hampers' },
      { label: 'Our Story', page: 'story' },
      { label: 'Contact', page: 'contact' }
    ];

    return (
      <header className="sticky top-0 z-40 w-full">
        {/* A. Slim Announcement Bar */}
        <div className="bg-[#EAD8D0] text-[#30221D] border-b border-[#D8C3A5]/40 px-4 py-2 text-center">
          <p className="text-[11px] sm:text-xs tracking-[0.14em] uppercase font-medium">
            Complimentary Hand-Delivered Shipping on Orders Above ₹1,499 &nbsp;•&nbsp; Use Code{' '}
            <span className="underline underline-offset-4 font-semibold">MUMMA10</span> for 10% Off
          </p>
        </div>

        {/* B. Main Sticky Navigation Bar */}
        <div
          className={`transition-all duration-300 border-b ${
            scrolled
              ? 'bg-[#FFFDF9]/95 backdrop-blur-md border-[#D8C3A5]/60 shadow-[0_4px_24px_-8px_rgba(48,34,29,0.08)] py-3'
              : 'bg-[#F8F3EB]/95 backdrop-blur-sm border-[#D8C3A5]/40 py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
            {/* Left: Mobile Menu Trigger + Logo */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 text-[#30221D] hover:text-[#4B3028]"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <BrandLogo onClick={() => navigateTo('home')} />
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = activePage === link.page;
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() =>
                      navigateTo(link.page, link.category ? { category: link.category } : {})
                    }
                    className={`relative py-1 text-[12px] uppercase tracking-[0.16em] font-medium transition-colors ${
                      isActive ? 'text-[#4B3028]' : 'text-[#30221D]/80 hover:text-[#4B3028]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#4B3028] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Right: Utility Icons (Search, Wishlist, Account, Cart) */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setIsSearchOpen((prev) => !prev)}
                className="p-2.5 text-[#30221D] hover:text-[#4B3028] hover:bg-[#EAD8D0]/40 transition-colors"
                aria-label="Search bakery"
              >
                <Search className="w-[19px] h-[19px]" />
              </button>

              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2.5 text-[#30221D] hover:text-[#4B3028] hover:bg-[#EAD8D0]/40 transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-[19px] h-[19px]" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#EAD8D0] border border-[#4B3028]/30 text-[#30221D] text-[10px] font-semibold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsAccountOpen(true)}
                className="hidden sm:flex p-2.5 text-[#30221D] hover:text-[#4B3028] hover:bg-[#EAD8D0]/40 transition-colors"
                aria-label="Account"
              >
                <User className="w-[19px] h-[19px]" />
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 text-[#30221D] hover:text-[#4B3028] hover:bg-[#EAD8D0]/40 transition-colors flex items-center gap-1.5"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-[19px] h-[19px]" />
                <span className="px-1.5 py-0.5 bg-[#4B3028] text-[#FFFDF9] text-[10px] font-semibold tracking-wider">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Expandable Live Search Bar */}
          {isSearchOpen && (
            <div className="border-t border-[#D8C3A5]/40 bg-[#FFFDF9] px-4 py-4 animate-fade-in">
              <div className="max-w-3xl mx-auto flex items-center gap-3">
                <Search className="w-4 h-4 text-[#4B3028]/70 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleProductCount(PRODUCTS_PER_BATCH);
                    if (activePage !== 'shop') {
                      setActivePage('shop');
                      setSelectedCategory('All');
                      setSelectedSubcategory('All');
                    }
                  }}
                  placeholder="Search Belgian truffle cakes, Biscoff cheesecake, hampers, sourdough..."
                  autoFocus
                  className="w-full bg-transparent text-sm text-[#30221D] placeholder-[#30221D]/45 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setVisibleProductCount(PRODUCTS_PER_BATCH);
                    }}
                    className="text-xs uppercase tracking-wider text-[#4B3028] hover:underline"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1 text-[#30221D]/60 hover:text-[#30221D]"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    );
  };

  // ==========================================================================
  // 8. HOMEPAGE VIEW (SECTIONS C THROUGH J)
  // ==========================================================================
  const HomePage = () => {
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

    const galleryItems = [
      {
        img: IMAGES.belgianTruffleCake,
        caption: '70% Belgian Couverture Truffle • Morning Glaze'
      },
      {
        img: IMAGES.butterCroissants,
        caption: '27-Layer Cultured Butter Croissants Out of the Deck Oven'
      },
      {
        img: IMAGES.festiveHamper,
        caption: 'Hand-Tied Linen Keepsake Hampers for Festive Gifting'
      },
      {
        img: IMAGES.biscoffCheesecake,
        caption: 'Slow-Baked Lotus Biscoff Cheesecake Slices'
      },
      {
        img: IMAGES.storyBaker,
        caption: 'Small-Batch Craftsmanship in the Mumma’s Kitchen'
      },
      {
        img: IMAGES.coffeeCombo,
        caption: 'Chikmagalur Single-Estate Pour-Over & Warm Brioche'
      }
    ];

    return (
      <div className="animate-fade-in">
        {/* C. FULL-WIDTH EDITORIAL HERO SECTION */}
        <section className="relative flex min-h-[85vh] w-full items-end overflow-hidden bg-[#30221D] lg:min-h-[88vh]">
          <SafeImage
            src={IMAGES.heroCake}
            alt="Mumma's Bakery Signature Patisserie Cake"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
          />
          {/* Refined Editorial Gradient Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#30221D]/90 via-[#30221D]/45 to-[#30221D]/15" />

          <div className="absolute right-4 top-4 z-20 sm:right-10 sm:top-8">
            <RotatingBakerySticker
              onClick={(event) => {
                spawnCookieCrumbs(event);
                navigateTo('shop', { category: 'All' });
              }}
            />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 pb-12 pt-28 sm:px-6 lg:flex-row lg:items-end lg:px-10 lg:pb-16">
            <div className="max-w-4xl text-[#FFFDF9]">
              <div
                data-reveal="up"
                data-reveal-key="hero-eyebrow"
                style={{ '--reveal-delay': '80ms' }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FFFDF9]/10 backdrop-blur-md border border-[#D8C3A5]/40 mb-6"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#EAD8D0]" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#EAD8D0] font-medium">
                  Mumma&apos;s Bakery • Every Bite Feels Like Home
                </span>
              </div>

              <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-[68px] font-medium leading-[1.06] tracking-tight text-[#FFFDF9]">
                <span className="block overflow-hidden pb-1">
                  <span
                    data-reveal="line"
                    data-reveal-key="hero-title-love"
                    style={{ '--reveal-delay': '150ms' }}
                    className="block"
                  >
                    Made with Love.
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span
                    data-reveal="line"
                    data-reveal-key="hero-title-delight"
                    style={{ '--reveal-delay': '300ms' }}
                    className="block italic font-normal text-[#EAD8D0]"
                  >
                    Crafted to Delight.
                  </span>
                </span>
              </h1>

              <p
                data-reveal="up"
                data-reveal-key="hero-copy"
                style={{ '--reveal-delay': '450ms' }}
                className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-[#FFFDF9]/85 sm:text-base lg:text-lg"
              >
                Thoughtfully crafted cakes, indulgent bakes and beautiful gifting experiences for
                life&apos;s sweetest moments — baked fresh to order with Belgian couverture,
                cultured butter, and Mumma&apos;s timeless care.
              </p>

              {/* Subtle Trust Pillars */}
              <div
                data-reveal="up"
                data-reveal-key="hero-trust"
                style={{ '--reveal-delay': '600ms' }}
                className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-[#FFFDF9]/25 pt-5 text-[10px] text-[#FFFDF9]/85 sm:mt-10 sm:gap-4 sm:text-xs"
              >
                <div>
                  <span className="font-serif-editorial text-lg text-[#EAD8D0] block">100% Fresh</span>
                  Baked to Order Daily
                </div>
                <div>
                  <span className="font-serif-editorial text-lg text-[#EAD8D0] block">Eggless Friendly</span>
                  Dedicated Eggless Kitchen
                </div>
                <div>
                  <span className="font-serif-editorial text-lg text-[#EAD8D0] block">Hand-Delivered</span>
                  White-Glove Cake Care
                </div>
              </div>
            </div>

            <div
              data-reveal="up"
              data-reveal-key="hero-actions"
              style={{ '--reveal-delay': '760ms' }}
              className="flex shrink-0 flex-col gap-3 sm:flex-row lg:w-64 lg:flex-col"
            >
              <button
                type="button"
                onClick={(event) => {
                  spawnCookieCrumbs(event);
                  navigateTo('shop', { category: 'All' });
                }}
                className="rounded-full border border-[#4B3028] bg-[#EAD8D0] px-7 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#30221D] shadow-[3px_3px_0px_#4B3028] transition-all hover:bg-[#DFC4BA] active:translate-x-px active:translate-y-px active:shadow-none sm:px-8 sm:py-4"
              >
                Explore Our Collection
              </button>
              <button
                type="button"
                onClick={(event) => {
                  spawnCookieCrumbs(event);
                  navigateTo('custom-cakes');
                }}
                className="rounded-full border border-[#FFFDF9]/75 bg-[#FFFDF9]/90 px-7 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#30221D] transition-colors hover:bg-[#FFFDF9] sm:px-8 sm:py-4"
              >
                Customise Your Cake
              </button>
            </div>
          </div>
        </section>

        <section className="bakery-ribbon overflow-hidden border-y border-[#D8C3A5]/45 bg-[#FFFDF9] py-5 sm:py-7" aria-label="Fresh from Mumma's kitchen">
          <div className="bakery-ribbon-track flex items-center gap-3 px-3 sm:gap-4 sm:px-4" aria-hidden="true">
            {[...galleryItems, ...galleryItems].map((item, index) => (
              <div
                key={`${item.caption}-${index}`}
                className="relative h-24 w-40 shrink-0 overflow-hidden border border-[#D8C3A5]/45 sm:h-32 sm:w-52"
              >
                <SafeImage
                  src={item.img}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-[#30221D]/60 px-2 py-1.5 text-[8px] uppercase leading-tight tracking-[0.12em] text-[#FFFDF9] sm:text-[9px]">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* D. SHOP BY CATEGORY (ALL 6 PRODUCT CATEGORIES) */}
        <section className="py-12 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 sm:mb-12 gap-4">
            <div>
              <span data-reveal="up" data-reveal-key="categories-kicker" className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-2">
                Curated Patisserie Collections
              </span>
              <h2 data-reveal="up" data-reveal-key="categories-title" className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium">
                Shop by Category
              </h2>
            </div>
            <p data-reveal="up" data-reveal-key="categories-copy" className="text-sm text-[#30221D]/70 max-w-md leading-relaxed">
              From bespoke celebration tiers and heirloom hampers to slow-baked cheesecakes and
              morning sourdough.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {CATEGORIES.map((cat, index) => (
              <button
                key={cat.id}
                type="button"
                data-reveal="up"
                data-reveal-key={`category-${cat.id}`}
                style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}
                onClick={() => {
                  if (cat.id === 'Customised Cakes') {
                    navigateTo('shop', { category: 'Customised Cakes' });
                  } else {
                    navigateTo('shop', { category: cat.id });
                  }
                }}
                className="group flex min-w-0 flex-col rounded-t-[72px] rounded-b-lg border border-[#D8C3A5]/75 bg-[#FFFDF9] p-2 text-left transition-all duration-500 hover:-translate-y-1 hover:border-[#4B3028]/50 hover:shadow-[5px_5px_0px_rgba(75,48,40,0.22)] focus:outline-none sm:rounded-t-[136px] sm:rounded-b-lg sm:p-2.5"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[64px] rounded-b-md border border-[#D8C3A5]/50 bg-[#F3ECE1] sm:rounded-t-[126px]">
                  <SafeImage
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1 sm:px-2.5 sm:pt-4">
                  <span className="text-[8px] uppercase tracking-[0.12em] text-[#4B3028]/80 sm:text-[10px] sm:tracking-wider">
                    {cat.subcategories.length} Specialties
                  </span>
                  <h3 className="mt-1 font-serif-editorial text-base font-semibold leading-snug text-[#30221D] transition-colors group-hover:text-[#4B3028] sm:text-xl">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-1 text-[10px] leading-relaxed text-[#30221D]/70 sm:text-[13px]">{cat.tagline}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#D8C3A5]/45 pt-2.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-[#4B3028] sm:mt-4 sm:pt-3 sm:text-[10px] sm:tracking-[0.15em]">
                    <span>Explore</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1 sm:h-3.5 sm:w-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* E. BESTSELLERS SECTION (8 SIGNATURE PRODUCTS) */}
        <section className="py-20 lg:py-24 bg-[#FFFDF9] border-y border-[#D8C3A5]/45" data-reveal="up" data-reveal-key="home-bestsellers">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-2">
                  Most Cherished by Our Patrons
                </span>
                <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium">
                  Mumma&apos;s Signature Bestsellers
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('shop', { category: 'All' })}
                className="self-start sm:self-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#4B3028] font-semibold border-b border-[#4B3028] pb-1 hover:opacity-75 transition-opacity"
              >
                View Full Menu <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
              {bestsellers.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={(p) => navigateTo('product', { product: p })}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          </div>
        </section>

        {/* F. CUSTOMISED CAKES SHOWCASE */}
        <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10" data-reveal="up" data-reveal-key="home-custom-cakes">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#FFFDF9] border border-[#D8C3A5]/55 p-6 sm:p-10 lg:p-14">
            <div className="lg:col-span-6 relative aspect-[4/4.3] overflow-hidden bg-[#EAD8D0]/30">
              <SafeImage
                src={IMAGES.weddingTieredCake}
                alt="Bespoke Celebration Cake by Mumma's Bakery"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#FFFDF9]/95 backdrop-blur-sm border border-[#D8C3A5]/60 p-4">
                <p className="font-serif-editorial italic text-lg text-[#30221D]">
                  &ldquo;Every milestone deserves a centerpiece baked from scratch.&rdquo;
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <span data-reveal="up" data-reveal-key="custom-kicker" className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium mb-3">
                Bespoke Cake Atelier
              </span>
              <h2 data-reveal="up" data-reveal-key="custom-title" style={{ '--reveal-delay': '100ms' }} className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium leading-tight">
                Customised Cakes for Life&apos;s Unforgettable Chapters
              </h2>
              <p data-reveal="up" data-reveal-key="custom-copy" style={{ '--reveal-delay': '200ms' }} className="mt-5 text-[#30221D]/75 leading-relaxed text-sm sm:text-base">
                Whether it is a child&apos;s first birthday, a golden anniversary, an intimate
                floral wedding tier, or a cherished edible photo cake — our pastry artists collaborate
                with you on every flavour layer, palette knife finish, and handwritten inscription.
              </p>

              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-[#30221D]/85">
                {[
                  'Birthday Cakes',
                  'Anniversary Cakes',
                  'Wedding Tiers',
                  'Designer Minimalist',
                  'Theme-Based Cakes',
                  'Edible Photo Cakes'
                ].map((tag) => (
                  <div
                    key={tag}
                    className="px-3 py-2 bg-[#F8F3EB] border border-[#D8C3A5]/50 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4B3028]" />
                    {tag}
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateTo('custom-cakes')}
                  className="px-8 py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors inline-flex items-center gap-2.5"
                >
                  Design Your Own Cake <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: 'Customised Cakes' })}
                  className="px-6 py-4 border border-[#4B3028]/40 text-[#30221D] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#EAD8D0]/40 transition-colors"
                >
                  Browse Ready Designs
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* G. HAMPERS & GIFTING SECTION */}
        <section className="py-20 lg:py-28 bg-[#EAD8D0]/45 border-y border-[#D8C3A5]/50" data-reveal="up" data-reveal-key="home-hampers">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <span data-reveal="up" data-reveal-key="gifting-kicker" className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-3">
                  Curated Gifting & Keepsake Trunks
                </span>
                <h2 data-reveal="up" data-reveal-key="gifting-title" style={{ '--reveal-delay': '100ms' }} className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium leading-tight">
                  Make Every Celebration Sweeter.
                </h2>
                <p data-reveal="up" data-reveal-key="gifting-copy" style={{ '--reveal-delay': '200ms' }} className="mt-5 text-[#30221D]/75 leading-relaxed text-sm sm:text-base">
                  Thoughtfully assembled gift boxes wrapped in linen-textured boards, satin
                  ribbons, and wax-sealed notes. Fill your hamper with small-batch cookies,
                  Belgian brownies, tea loaves, couverture bonbons, and Chikmagalur roast coffee.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#30221D]/85">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4B3028]" />
                    Festive, Birthday, Wedding & Corporate Gifting Curations
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4B3028]" />
                    Customise every delicacy inside & add a handwritten note
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#4B3028]" />
                    Pan-India courier dispatch & same-day NCR hand delivery
                  </li>
                </ul>

                <div className="mt-9 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => navigateTo('hampers')}
                    className="px-8 py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors"
                  >
                    Build a Custom Hamper
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('shop', { category: 'Customised Hampers' })}
                    className="px-6 py-4 bg-[#FFFDF9] border border-[#D8C3A5] text-[#30221D] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#F8F3EB] transition-colors"
                  >
                    Shop Signature Boxes
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-2 gap-4 sm:gap-6">
                <div className="aspect-[4/5] overflow-hidden border border-[#D8C3A5]/60 bg-[#FFFDF9]">
                  <SafeImage
                    src={IMAGES.festiveHamper}
                    alt="Mumma's Bakery Signature Gift Hamper"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden border border-[#D8C3A5]/60 bg-[#FFFDF9] mt-6 sm:mt-10">
                  <SafeImage
                    src={IMAGES.chocolateHamper}
                    alt="Artisanal Chocolate & Bake Box"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* H. BRAND STORY SECTION */}
        <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10" data-reveal="up" data-reveal-key="home-story">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3.6] overflow-hidden border border-[#D8C3A5]/50">
                <SafeImage
                  src={IMAGES.storyBaker}
                  alt="Handcrafted Baking at Mumma's Bakery"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <span data-reveal="up" data-reveal-key="story-kicker" className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-3">
                Our Heritage & Philosophy
              </span>
              <h2 data-reveal="up" data-reveal-key="story-title" style={{ '--reveal-delay': '100ms' }} className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium leading-tight">
                Born in a Home Kitchen. Perfected as a Luxury Patisserie.
              </h2>
              <p data-reveal="up" data-reveal-key="story-copy-one" style={{ '--reveal-delay': '200ms' }} className="mt-5 text-[#30221D]/75 leading-relaxed text-sm sm:text-base">
                Mumma&apos;s Bakery began with a handwritten recipe notebook, the aroma of browned
                butter wafting through sunlit afternoons, and an uncompromising belief that real
                ingredients need no shortcuts.
              </p>
              <p data-reveal="up" data-reveal-key="story-copy-two" style={{ '--reveal-delay': '300ms' }} className="mt-4 text-[#30221D]/75 leading-relaxed text-sm sm:text-base">
                Today, every sponge, laminated croissant, and slow-baked cheesecake is crafted in
                small batches using single-origin Belgian couverture, 84% cultured butter, organic
                stone-milled flours, and zero artificial preservatives or premixes.
              </p>

              <div className="mt-8 pt-8 border-t border-[#D8C3A5]/50 grid grid-cols-3 gap-6">
                <div>
                  <span className="font-serif-editorial text-2xl sm:text-3xl text-[#4B3028] font-semibold block">
                    Zero
                  </span>
                  <span className="text-xs text-[#30221D]/70 mt-1 block">
                    Premixes or Preservatives
                  </span>
                </div>
                <div>
                  <span className="font-serif-editorial text-2xl sm:text-3xl text-[#4B3028] font-semibold block">
                    100%
                  </span>
                  <span className="text-xs text-[#30221D]/70 mt-1 block">
                    Couverture & Real Butter
                  </span>
                </div>
                <div>
                  <span className="font-serif-editorial text-2xl sm:text-3xl text-[#4B3028] font-semibold block">
                    15,000+
                  </span>
                  <span className="text-xs text-[#30221D]/70 mt-1 block">
                    Celebrations Sweetened
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('story')}
                className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#4B3028] font-semibold border-b border-[#4B3028] pb-1.5 hover:opacity-75 transition-opacity"
              >
                Read Our Full Story <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* I. INSTAGRAM / VISUAL GALLERY SECTION */}
        <section className="py-16 lg:py-24 bg-[#FFFDF9] border-t border-[#D8C3A5]/45" data-reveal="up" data-reveal-key="home-gallery">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span data-reveal="up" data-reveal-key="gallery-kicker" className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-2">
                @mummasbakery.in
              </span>
              <h2 data-reveal="up" data-reveal-key="gallery-title" style={{ '--reveal-delay': '100ms' }} className="font-serif-editorial text-3xl sm:text-4xl text-[#30221D] font-medium">
                From Our Oven & Patisserie Table
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {galleryItems.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-square overflow-hidden bg-[#EAD8D0]/30 border border-[#D8C3A5]/40"
                >
                  <SafeImage
                    src={item.img}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#30221D]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-[#FFFDF9]">
                    <Camera className="w-4 h-4 text-[#EAD8D0]" />
                    <p className="text-xs leading-snug">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* J. NEWSLETTER SECTION */}
        <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 max-w-4xl mx-auto text-center" data-reveal="up" data-reveal-key="home-newsletter">
          <span data-reveal="up" data-reveal-key="newsletter-kicker" className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-3">
            The Patisserie Letter
          </span>
          <h2 data-reveal="up" data-reveal-key="newsletter-title" style={{ '--reveal-delay': '100ms' }} className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium">
            A Little Sweetness in Your Inbox
          </h2>
          <p data-reveal="up" data-reveal-key="newsletter-copy" style={{ '--reveal-delay': '200ms' }} className="mt-4 text-sm sm:text-base text-[#30221D]/75 max-w-lg mx-auto leading-relaxed">
            Receive seasonal menu previews, festive hamper lookbooks, and an exclusive welcome
            treat on your first order from Mumma&apos;s Bakery.
          </p>

          {newsletterSubmitted ? (
            <div className="mt-8 p-5 bg-[#FFFDF9] border border-[#4B3028]/30 inline-flex items-center gap-3 text-sm text-[#30221D]">
              <CheckCircle2 className="w-5 h-5 text-[#4B3028]" />
              <span>
                Welcome to the Mumma&apos;s Bakery family. Use code{' '}
                <strong className="font-semibold">MUMMA10</strong> at checkout.
              </span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) {
                  setNewsletterSubmitted(true);
                  triggerToast("Subscribed to Mumma's Bakery Patisserie Letter!");
                }
              }}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3.5 bg-[#FFFDF9] border border-[#D8C3A5] text-sm text-[#30221D] placeholder-[#30221D]/45 focus:outline-none focus:border-[#4B3028]"
              />
              <button
                type="submit"
                className="px-7 py-3.5 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </section>
      </div>
    );
  };

  // ==========================================================================
  // 9. COMPLETE SHOP CATALOG PAGE (WITH CATEGORY, SUBCATEGORY, SEARCH & SORT)
  // ==========================================================================
  const ShopPage = () => {
    const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 animate-fade-in">
        {/* Breadcrumb & Editorial Header */}
        <div className="border-b border-[#D8C3A5]/50 pb-8 mb-8">
          <div className="flex items-center gap-2 text-xs text-[#30221D]/60 mb-3">
            <button type="button" onClick={() => navigateTo('home')} className="hover:underline">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#30221D] font-medium">
              {selectedCategory === 'All' ? 'All Collections' : activeCategoryObj?.title || selectedCategory}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#30221D] font-medium">
                {selectedCategory === 'All' ? 'The Complete Patisserie Menu' : activeCategoryObj?.title || selectedCategory}
              </h1>
              <p className="text-sm text-[#30221D]/70 mt-2 max-w-2xl">
                {activeCategoryObj
                  ? activeCategoryObj.tagline
                  : 'Handcrafted cakes, slow-baked cheesecakes, heirloom hampers, tea loaves, morning viennoiserie, and estate roasts.'}
              </p>
            </div>

            {selectedCategory === 'Customised Cakes' && (
              <button
                type="button"
                onClick={() => navigateTo('custom-cakes')}
                className="px-5 py-3 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#30221D] transition-colors self-start"
              >
                Open Custom Cake Studio
              </button>
            )}
            {selectedCategory === 'Customised Hampers' && (
              <button
                type="button"
                onClick={() => navigateTo('hampers')}
                className="px-5 py-3 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#30221D] transition-colors self-start"
              >
                Open Hamper Builder
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedSubcategory('All');
              setVisibleProductCount(PRODUCTS_PER_BATCH);
            }}
            className={`px-4 py-2.5 text-xs uppercase tracking-[0.15em] whitespace-nowrap border transition-colors ${
              selectedCategory === 'All'
                ? 'bg-[#4B3028] text-[#FFFDF9] border-[#4B3028]'
                : 'bg-[#FFFDF9] text-[#30221D] border-[#D8C3A5]/60 hover:border-[#4B3028]'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedSubcategory('All');
                setVisibleProductCount(PRODUCTS_PER_BATCH);
              }}
              className={`px-4 py-2.5 text-xs uppercase tracking-[0.15em] whitespace-nowrap border transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#4B3028] text-[#FFFDF9] border-[#4B3028]'
                  : 'bg-[#FFFDF9] text-[#30221D] border-[#D8C3A5]/60 hover:border-[#4B3028]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Subcategory Pills when a Category is selected */}
        {activeCategoryObj && (
          <div className="flex items-center gap-2 flex-wrap mb-6 pt-2">
            <span className="text-[11px] uppercase tracking-widest text-[#30221D]/60 mr-1">
              Specialties:
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedSubcategory('All');
                setVisibleProductCount(PRODUCTS_PER_BATCH);
              }}
              className={`px-3 py-1 text-xs border transition-colors ${
                selectedSubcategory === 'All'
                  ? 'bg-[#EAD8D0] border-[#4B3028]/40 text-[#30221D] font-medium'
                  : 'bg-transparent border-[#D8C3A5]/50 text-[#30221D]/75 hover:border-[#4B3028]'
              }`}
            >
              All {activeCategoryObj.title}
            </button>
            {activeCategoryObj.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSelectedSubcategory(sub);
                  setVisibleProductCount(PRODUCTS_PER_BATCH);
                }}
                className={`px-3 py-1 text-xs border transition-colors ${
                  selectedSubcategory === sub
                    ? 'bg-[#EAD8D0] border-[#4B3028]/40 text-[#30221D] font-medium'
                    : 'bg-transparent border-[#D8C3A5]/50 text-[#30221D]/75 hover:border-[#4B3028]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Search & Sort Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FFFDF9] border border-[#D8C3A5]/50 p-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#30221D]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleProductCount(PRODUCTS_PER_BATCH);
              }}
              placeholder="Filter bakes by flavour or name..."
              className="w-full pl-10 pr-4 py-2 bg-[#F8F3EB] border border-[#D8C3A5]/50 text-xs text-[#30221D] focus:outline-none focus:border-[#4B3028]"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs text-[#30221D]/70">
              Showing <strong>{Math.min(visibleProductCount, filteredProducts.length)}</strong> of{' '}
              <strong>{filteredProducts.length}</strong> creations
            </span>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#4B3028]" />
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setVisibleProductCount(PRODUCTS_PER_BATCH);
                }}
                aria-label="Sort products"
                className="bg-[#F8F3EB] border border-[#D8C3A5]/60 px-3 py-2 text-xs text-[#30221D] focus:outline-none focus:border-[#4B3028]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="popularity">Sort: Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FFFDF9] border border-[#D8C3A5]/50 px-4">
            <p className="font-serif-editorial text-2xl text-[#30221D]">
              No creations matched your filter.
            </p>
            <p className="text-sm text-[#30221D]/70 mt-2">
              Try clearing your search or explore another patisserie category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedSubcategory('All');
                setSearchQuery('');
                setVisibleProductCount(PRODUCTS_PER_BATCH);
              }}
              className="mt-6 px-6 py-3 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.18em]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {filteredProducts.slice(0, visibleProductCount).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={(p) => navigateTo('product', { product: p })}
                onQuickView={(p) => setQuickViewProduct(p)}
                onAddToCart={handleAddToCart}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        )}

        {visibleProductCount < filteredProducts.length && (
          <div className="mt-10 flex justify-center">
            <button
              ref={loadMoreRef}
              type="button"
              onClick={loadMoreProducts}
              className="px-6 py-3 border border-[#4B3028]/45 text-[#4B3028] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#4B3028] hover:text-[#FFFDF9] transition-colors"
            >
              Load More Creations
            </button>
          </div>
        )}
      </div>
    );
  };

  // ==========================================================================
  // 10. PRODUCT DETAIL PAGE (PDP)
  // ==========================================================================
  const ProductDetailPage = () => {
    const product = selectedProduct || PRODUCTS[0];
    const [activeImgIdx, setActiveImgIdx] = useState(0);
    const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
    const [qty, setQty] = useState(1);
    const [cakeInscription, setCakeInscription] = useState('');

    useEffect(() => {
      setActiveImgIdx(0);
      setSelectedVariantIdx(0);
      setQty(1);
      setCakeInscription('');
    }, [product.id]);

    const currentVariant = product.variants[selectedVariantIdx] || product.variants[0];
    const relatedProducts = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16 animate-fade-in">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#30221D]/65 mb-8 flex-wrap">
          <button type="button" onClick={() => navigateTo('home')} className="hover:underline">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            type="button"
            onClick={() => navigateTo('shop', { category: product.category })}
            className="hover:underline"
          >
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#30221D] font-medium">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Multi-Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/4.3] overflow-hidden bg-[#FFFDF9] border border-[#D8C3A5]/50">
              <SafeImage
                src={product.images[activeImgIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImgIdx(i)}
                    className={`w-20 h-20 overflow-hidden border-2 transition-all ${
                      activeImgIdx === i ? 'border-[#4B3028]' : 'border-transparent opacity-65'
                    }`}
                  >
                    <SafeImage src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Editorial Details & Purchase Configurator */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#4B3028] font-semibold">
                {product.subcategory}
              </span>
              {product.dietary && (
                <span className="px-2.5 py-0.5 bg-[#EAD8D0]/60 text-[#30221D] text-[10px] uppercase tracking-wider">
                  {product.dietary}
                </span>
              )}
            </div>

            <h1 className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif-editorial text-3xl font-semibold text-[#4B3028]">
                {formatINR(currentVariant.price)}
              </span>
              <span className="text-xs text-[#30221D]/60">Inclusive of all taxes</span>
            </div>

            <p className="mt-5 text-sm sm:text-base text-[#30221D]/80 leading-relaxed">
              {product.description}
            </p>

            {/* Tasting Notes */}
            {product.tastingNotes && (
              <div className="mt-6 pt-5 border-t border-[#D8C3A5]/45">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#30221D]/60 block mb-2.5">
                  Tasting Notes & Key Ingredients
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="px-3 py-1.5 bg-[#FFFDF9] border border-[#D8C3A5]/60 text-xs text-[#30221D]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Variant / Weight Selector */}
            <div className="mt-6">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#30221D]/75 font-medium block mb-2.5">
                Select Size / Weight
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`px-4 py-2.5 text-xs border transition-colors ${
                      selectedVariantIdx === idx
                        ? 'bg-[#4B3028] text-[#FFFDF9] border-[#4B3028] font-medium'
                        : 'bg-[#FFFDF9] text-[#30221D] border-[#D8C3A5] hover:border-[#4B3028]'
                    }`}
                  >
                    {v.label} — {formatINR(v.price)}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Cake Message for Cakes/Cheesecakes */}
            {(product.category === 'Customised Cakes' || product.category === 'Cheesecakes') && (
              <div className="mt-5">
                <label className="text-[11px] uppercase tracking-[0.18em] text-[#30221D]/75 font-medium block mb-2">
                  Complimentary Chocolate Plaque Message (Optional)
                </label>
                <input
                  type="text"
                  maxLength={45}
                  value={cakeInscription}
                  onChange={(e) => setCakeInscription(e.target.value)}
                  placeholder="e.g., Happy Birthday Aarav!"
                  className="w-full px-3.5 py-2.5 bg-[#FFFDF9] border border-[#D8C3A5] text-sm text-[#30221D] focus:outline-none focus:border-[#4B3028]"
                />
              </div>
            )}

            {/* Quantity & Add to Cart Row */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <div className="inline-flex items-center justify-between border border-[#D8C3A5] bg-[#FFFDF9] px-3 py-2 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-1 text-[#30221D] hover:text-[#4B3028]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold text-[#30221D]">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-1 text-[#30221D] hover:text-[#4B3028]"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleAddToCart({
                    productId: product.id,
                    name: product.name,
                    image: product.images[0],
                    variant: currentVariant.label,
                    price: currentVariant.price,
                    quantity: qty,
                    customDetails: cakeInscription.trim()
                      ? { Message: cakeInscription.trim() }
                      : undefined
                  })
                }
                className="flex-1 py-4 px-8 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag • {formatINR(currentVariant.price * qty)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="p-4 border border-[#D8C3A5] bg-[#FFFDF9] text-[#30221D] hover:border-[#4B3028] flex items-center justify-center"
                aria-label="Toggle Wishlist"
              >
                <Heart
                  className={`w-5 h-5 ${
                    wishlist.includes(product.id) ? 'fill-[#8B3A3A] text-[#8B3A3A]' : ''
                  }`}
                />
              </button>
            </div>

            {/* Freshness & Delivery Guarantees */}
            <div className="mt-8 pt-6 border-t border-[#D8C3A5]/45 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#30221D]/75">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#4B3028] shrink-0 mt-0.5" />
                <span>Temperature-controlled hand delivery in insulated patisserie boxes.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#4B3028] shrink-0 mt-0.5" />
                <span>Baked fresh after your order is placed using 100% pure ingredients.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-14 border-t border-[#D8C3A5]/50">
            <h2 className="font-serif-editorial text-3xl text-[#30221D] font-medium mb-8">
              You May Also Adore
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onSelectProduct={(p) => navigateTo('product', { product: p })}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToCart={handleAddToCart}
                  isWishlisted={wishlist.includes(item.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ==========================================================================
  // 11. CUSTOMISED CAKES STUDIO PAGE (FULL INTERACTIVE BESPOKE FORM)
  // ==========================================================================
  const CustomCakesStudioPage = () => {
    const flavours = [
      { name: '70% Belgian Dark Chocolate Truffle', surcharge: 0 },
      { name: 'Madagascar Vanilla & Fresh Berry Chantilly', surcharge: 150 },
      { name: 'Roasted Hazelnut Praline Feuilletine', surcharge: 250 },
      { name: 'Iranian Pistachio, Rosewater & Saffron', surcharge: 300 },
      { name: 'Salted Caramel & Espresso Mascarpone', surcharge: 200 },
      { name: 'Classic Red Velvet & Cream Cheese', surcharge: 150 }
    ];

    const weights = [
      { label: '500g (Serves 6–8)', basePrice: 1650 },
      { label: '1 kg (Serves 12–15)', basePrice: 3100 },
      { label: '1.5 kg (Serves 18–22)', basePrice: 4550 },
      { label: '2 kg Two-Tier (Serves 25–30)', basePrice: 6200 },
      { label: '3 kg Grand Two-Tier (Serves 40+)', basePrice: 9200 }
    ];

    const themes = [
      'Minimalist Palette Knife & Fresh Florals',
      'Birthday Celebration & Gold Leaf',
      'Romantic Anniversary Ivory & Blush',
      'Intimate Wedding Tiered Couture',
      'Whimsical Theme-Based Custom Art',
      'Vintage Lambeth Edible Photo Cake'
    ];

    const [selectedFlavour, setSelectedFlavour] = useState(flavours[0]);
    const [selectedWeight, setSelectedWeight] = useState(weights[1]);
    const [selectedTheme, setSelectedTheme] = useState(themes[0]);
    const [dietaryPref, setDietaryPref] = useState('100% Eggless');
    const [cakeMessage, setCakeMessage] = useState('');
    const [deliveryDate, setDeliveryDate] = useState(() => {
      const tomorrow = new Date(Date.now() + 86400000);
      return tomorrow.toISOString().split('T')[0];
    });
    const [deliverySlot, setDeliverySlot] = useState('12:00 PM – 3:00 PM');
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [referenceImageName, setReferenceImageName] = useState('');
    const [referencePreviewUrl, setReferencePreviewUrl] = useState(null);

    const calculatedPrice = selectedWeight.basePrice + selectedFlavour.surcharge;

    const handleImageUpload = (e) => {
      const file = e.target.files?.[0];
      if (file) {
        setReferenceImageName(file.name);
        const reader = new FileReader();
        reader.onload = () => setReferencePreviewUrl(reader.result);
        reader.readAsDataURL(file);
      }
    };

    const handleAddCustomCake = (e) => {
      e.preventDefault();
      handleAddToCart({
        productId: 'custom-bespoke-cake',
        name: `Bespoke ${selectedFlavour.name.split(' ')[0]} Celebration Cake`,
        image: referencePreviewUrl || IMAGES.weddingTieredCake,
        variant: `${selectedWeight.label} • ${dietaryPref}`,
        price: calculatedPrice,
        quantity: 1,
        customDetails: {
          Flavour: selectedFlavour.name,
          Theme: selectedTheme,
          Message: cakeMessage || 'None',
          Delivery: `${deliveryDate} (${deliverySlot})`,
          Notes: specialInstructions || 'Standard Chef Finish',
          Reference: referenceImageName || 'None'
        }
      });
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 animate-fade-in">
        <div className="max-w-3xl mb-10">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-2">
            Mumma&apos;s Bespoke Cake Atelier
          </span>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#30221D] font-medium">
            Design Your Customised Cake
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#30221D]/75 leading-relaxed">
            Every custom cake is baked from scratch to your exact flavour, weight, and aesthetic
            specifications. Upload an inspiration image and our head pastry chef will bring it to
            life.
          </p>
        </div>

        <form onSubmit={handleAddCustomCake} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Form Controls */}
          <div className="lg:col-span-8 space-y-8 bg-[#FFFDF9] border border-[#D8C3A5]/55 p-6 sm:p-9">
            {/* 1. Cake Flavour */}
            <div>
              <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                1. Choose Your Sponge & Filling Flavour
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {flavours.map((flav) => {
                  const active = selectedFlavour.name === flav.name;
                  return (
                    <button
                      key={flav.name}
                      type="button"
                      onClick={() => setSelectedFlavour(flav)}
                      className={`p-3.5 text-left border transition-all flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-[#EAD8D0]/55 border-[#4B3028] text-[#30221D]'
                          : 'bg-[#F8F3EB]/60 border-[#D8C3A5]/60 text-[#30221D]/85 hover:border-[#4B3028]'
                      }`}
                    >
                      <span className="text-xs font-medium leading-snug">{flav.name}</span>
                      <span className="text-[11px] text-[#4B3028] whitespace-nowrap font-semibold">
                        {flav.surcharge === 0 ? 'Included' : `+${formatINR(flav.surcharge)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Size / Weight & Eggless Preference */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#D8C3A5]/40">
              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                  2. Select Cake Size / Weight
                </label>
                <div className="space-y-2">
                  {weights.map((w) => (
                    <button
                      key={w.label}
                      type="button"
                      onClick={() => setSelectedWeight(w)}
                      className={`w-full px-4 py-2.5 text-left text-xs border flex items-center justify-between ${
                        selectedWeight.label === w.label
                          ? 'bg-[#4B3028] text-[#FFFDF9] border-[#4B3028]'
                          : 'bg-[#F8F3EB]/60 text-[#30221D] border-[#D8C3A5]/60 hover:border-[#4B3028]'
                      }`}
                    >
                      <span>{w.label}</span>
                      <span className="font-semibold">{formatINR(w.basePrice)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                  3. Design / Theme & Dietary Choice
                </label>
                <select
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs text-[#30221D] mb-4 focus:outline-none focus:border-[#4B3028]"
                >
                  {themes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-2.5">
                  {['100% Eggless', 'Classic (With Egg)'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDietaryPref(opt)}
                      className={`py-2.5 px-3 text-xs border text-center ${
                        dietaryPref === opt
                          ? 'bg-[#EAD8D0] border-[#4B3028] font-semibold text-[#30221D]'
                          : 'bg-[#F8F3EB]/60 border-[#D8C3A5] text-[#30221D]/75'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {/* Message on Cake */}
                <div className="mt-4">
                  <label className="text-[11px] uppercase tracking-[0.16em] text-[#30221D]/80 font-medium block mb-1.5">
                    Message on Cake
                  </label>
                  <input
                    type="text"
                    maxLength={50}
                    value={cakeMessage}
                    onChange={(e) => setCakeMessage(e.target.value)}
                    placeholder="e.g., Happy 25th Anniversary Mom & Dad"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs text-[#30221D] focus:outline-none focus:border-[#4B3028]"
                  />
                </div>
              </div>
            </div>

            {/* 4. Delivery Date, Time Slot & Reference Image Upload */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#D8C3A5]/40">
              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                  4. Preferred Delivery Date & Slot
                </label>
                <div className="space-y-3">
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs text-[#30221D] focus:outline-none focus:border-[#4B3028]"
                    />
                  </div>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs text-[#30221D] focus:outline-none focus:border-[#4B3028]"
                  >
                    <option>10:00 AM – 12:00 PM (Morning)</option>
                    <option>12:00 PM – 3:00 PM (Afternoon)</option>
                    <option>4:00 PM – 7:00 PM (Evening)</option>
                    <option>7:00 PM – 9:30 PM (Dinner Celebration)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                  5. Reference Design / Photo Upload
                </label>
                <label className="flex flex-col items-center justify-center border border-dashed border-[#4B3028]/50 bg-[#F8F3EB]/70 p-4 cursor-pointer hover:bg-[#EAD8D0]/30 transition-colors text-center">
                  <Upload className="w-5 h-5 text-[#4B3028] mb-1.5" />
                  <span className="text-xs font-medium text-[#30221D]">
                    {referenceImageName || 'Upload Inspiration or Edible Photo'}
                  </span>
                  <span className="text-[10px] text-[#30221D]/60 mt-0.5">
                    PNG, JPG up to 10MB
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* 6. Special Instructions */}
            <div className="pt-4">
              <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-2">
                6. Special Instructions & Colour Palette Notes
              </label>
              <textarea
                rows={3}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Tell us about frosting colours (e.g., sage green & ivory), allergy notes, or floral accents..."
                className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs text-[#30221D] focus:outline-none focus:border-[#4B3028]"
              />
            </div>
          </div>

          {/* Right Live Bespoke Summary Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-[#FFFDF9] border border-[#D8C3A5]/65 p-6 sm:p-7">
              <div className="aspect-[16/10] overflow-hidden mb-5 bg-[#EAD8D0]/30 border border-[#D8C3A5]/40">
                <SafeImage
                  src={referencePreviewUrl || IMAGES.weddingTieredCake}
                  alt="Custom Cake Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="text-[10px] uppercase tracking-[0.22em] text-[#4B3028] font-semibold">
                Your Bespoke Specification
              </span>
              <h3 className="font-serif-editorial text-2xl text-[#30221D] mt-1">
                Custom Celebration Cake
              </h3>

              <dl className="mt-4 space-y-2.5 text-xs border-y border-[#D8C3A5]/45 py-4">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#30221D]/65">Flavour:</dt>
                  <dd className="font-medium text-right text-[#30221D]">{selectedFlavour.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#30221D]/65">Weight & Dietary:</dt>
                  <dd className="font-medium text-right text-[#30221D]">
                    {selectedWeight.label} ({dietaryPref})
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#30221D]/65">Style:</dt>
                  <dd className="font-medium text-right text-[#30221D]">{selectedTheme}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#30221D]/65">Delivery:</dt>
                  <dd className="font-medium text-right text-[#30221D]">{deliveryDate}</dd>
                </div>
                {cakeMessage && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#30221D]/65">Inscription:</dt>
                    <dd className="italic text-right text-[#4B3028]">&ldquo;{cakeMessage}&rdquo;</dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-widest text-[#30221D]/70">
                  Estimated Total
                </span>
                <span className="font-serif-editorial text-3xl font-semibold text-[#30221D]">
                  {formatINR(calculatedPrice)}
                </span>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors flex items-center justify-center gap-2"
              >
                <Cake className="w-4 h-4" />
                Add Custom Cake to Bag
              </button>

              <p className="mt-3 text-[11px] text-[#30221D]/60 text-center">
                Our cake concierge calls within 2 hours of order confirmation to review fine design
                details.
              </p>
            </div>
          </div>
        </form>
      </div>
    );
  };

  // ==========================================================================
  // 12. CUSTOMISED HAMPERS BUILDER PAGE
  // ==========================================================================
  const CustomHampersPage = () => {
    const hamperSizes = [
      { id: 'petite', name: 'Petite Keepsake Box', maxItems: 4, boxFee: 350 },
      { id: 'signature', name: 'Signature Celebration Trunk', maxItems: 6, boxFee: 550 },
      { id: 'royal', name: 'Grand Heirloom Hamper', maxItems: 8, boxFee: 850 }
    ];

    const packagingOptions = [
      'Warm Cream Linen Box & Satin Ribbon',
      'Blush Velvet & Brass Clasp Keepsake Trunk',
      'Eco Kraft & Wax-Sealed Botanical Wrap'
    ];

    const hamperTreats = [
      { id: 'ht-1', name: 'Brown Butter Sea-Salt Cookies (4 pcs)', price: 380 },
      { id: 'ht-2', name: '70% Belgian Fudge Brownies (4 pcs)', price: 420 },
      { id: 'ht-3', name: 'Toasted Almond & Orange Tea Loaf', price: 650 },
      { id: 'ht-4', name: 'Chikmagalur Single-Estate Coffee Tin (200g)', price: 520 },
      { id: 'ht-5', name: 'Roasted Hazelnut Couverture Dragees Jar', price: 480 },
      { id: 'ht-6', name: 'Caramelised Biscoff & White Choc Bark', price: 440 },
      { id: 'ht-7', name: 'Spiced Orchard Fruit & Nut Cake', price: 690 },
      { id: 'ht-8', name: 'Rosemary & Sea-Salt Sourdough Lavash', price: 290 }
    ];

    const [selectedSize, setSelectedSize] = useState(hamperSizes[1]);
    const [selectedPackaging, setSelectedPackaging] = useState(packagingOptions[0]);
    const [selectedTreatIds, setSelectedTreatIds] = useState(['ht-1', 'ht-2', 'ht-3', 'ht-4']);
    const [giftNote, setGiftNote] = useState('');

    const toggleTreat = (id) => {
      setSelectedTreatIds((prev) => {
        if (prev.includes(id)) {
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= selectedSize.maxItems) {
          triggerToast(`Maximum ${selectedSize.maxItems} delicacies for ${selectedSize.name}`);
          return prev;
        }
        return [...prev, id];
      });
    };

    const selectedTreats = hamperTreats.filter((t) => selectedTreatIds.includes(t.id));
    const hamperTotal =
      selectedSize.boxFee + selectedTreats.reduce((sum, item) => sum + item.price, 0);

    const handleAddCustomHamper = () => {
      if (selectedTreats.length === 0) {
        triggerToast('Please select at least 1 delicacy for your hamper');
        return;
      }
      handleAddToCart({
        productId: 'custom-curated-hamper',
        name: `Custom ${selectedSize.name}`,
        image: IMAGES.festiveHamper,
        variant: `${selectedTreats.length} Curated Items`,
        price: hamperTotal,
        quantity: 1,
        customDetails: {
          Packaging: selectedPackaging,
          Contents: selectedTreats.map((t) => t.name).join(', '),
          GiftNote: giftNote || 'Blank Calligraphy Card'
        }
      });
    };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 animate-fade-in">
        <div className="max-w-3xl mb-10">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-2">
            Bespoke Gifting Studio
          </span>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#30221D] font-medium">
            Curate Your Customised Hamper
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#30221D]/75 leading-relaxed">
            Select your keepsake trunk size, hand-pick your favourite Mumma&apos;s Bakery bakes and
            roasts, and add a wax-sealed personalised message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8 bg-[#FFFDF9] border border-[#D8C3A5]/55 p-6 sm:p-9">
            {/* Step 1: Hamper Size */}
            <div>
              <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                1. Choose Keepsake Hamper Size
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {hamperSizes.map((sz) => {
                  const active = selectedSize.id === sz.id;
                  return (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => {
                        setSelectedSize(sz);
                        setSelectedTreatIds((prev) => prev.slice(0, sz.maxItems));
                      }}
                      className={`p-4 border text-left transition-all ${
                        active
                          ? 'bg-[#4B3028] text-[#FFFDF9] border-[#4B3028]'
                          : 'bg-[#F8F3EB]/70 text-[#30221D] border-[#D8C3A5] hover:border-[#4B3028]'
                      }`}
                    >
                      <span className="font-serif-editorial text-xl block">{sz.name}</span>
                      <span className="text-[11px] opacity-80 block mt-1">
                        Up to {sz.maxItems} delicacies • Box {formatINR(sz.boxFee)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Delicacies */}
            <div className="pt-6 border-t border-[#D8C3A5]/45">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold">
                  2. Select Artisanal Delicacies ({selectedTreatIds.length}/{selectedSize.maxItems})
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {hamperTreats.map((treat) => {
                  const checked = selectedTreatIds.includes(treat.id);
                  return (
                    <button
                      key={treat.id}
                      type="button"
                      onClick={() => toggleTreat(treat.id)}
                      className={`p-3.5 border text-left flex items-center justify-between gap-3 transition-colors ${
                        checked
                          ? 'bg-[#EAD8D0]/55 border-[#4B3028] text-[#30221D]'
                          : 'bg-[#F8F3EB]/50 border-[#D8C3A5]/60 text-[#30221D]/85 hover:border-[#4B3028]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-[#4B3028] border-[#4B3028] text-[#FFFDF9]'
                              : 'border-[#4B3028]/50'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="text-xs font-medium">{treat.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-[#4B3028] whitespace-nowrap">
                        {formatINR(treat.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Gift Packaging & Handwritten Note */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#D8C3A5]/45">
              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                  3. Gift Packaging Finish
                </label>
                <div className="space-y-2">
                  {packagingOptions.map((pkg) => (
                    <button
                      key={pkg}
                      type="button"
                      onClick={() => setSelectedPackaging(pkg)}
                      className={`w-full px-3.5 py-2.5 text-left text-xs border ${
                        selectedPackaging === pkg
                          ? 'bg-[#EAD8D0] border-[#4B3028] font-semibold text-[#30221D]'
                          : 'bg-[#F8F3EB]/60 border-[#D8C3A5] text-[#30221D]/80'
                      }`}
                    >
                      {pkg}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.18em] text-[#30221D] font-semibold block mb-3">
                  4. Personalised Handwritten Note
                </label>
                <textarea
                  rows={4}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Write your heartfelt message to be inscribed on cotton-rag stationery..."
                  className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs text-[#30221D] focus:outline-none focus:border-[#4B3028]"
                />
              </div>
            </div>
          </div>

          {/* Right Hamper Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-[#FFFDF9] border border-[#D8C3A5]/65 p-6 sm:p-7">
              <div className="aspect-[16/10] overflow-hidden mb-5">
                <SafeImage
                  src={IMAGES.festiveHamper}
                  alt="Custom Hamper Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif-editorial text-2xl text-[#30221D]">{selectedSize.name}</h3>
              <p className="text-xs text-[#4B3028] mt-1">{selectedPackaging}</p>

              <div className="mt-4 border-y border-[#D8C3A5]/45 py-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#30221D]/70">
                  <span>Keepsake Box & Ribbon</span>
                  <span>{formatINR(selectedSize.boxFee)}</span>
                </div>
                {selectedTreats.map((t) => (
                  <div key={t.id} className="flex justify-between text-[#30221D]">
                    <span className="truncate pr-2">• {t.name}</span>
                    <span className="shrink-0">{formatINR(t.price)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-widest text-[#30221D]/70">
                  Hamper Total
                </span>
                <span className="font-serif-editorial text-3xl font-semibold text-[#30221D]">
                  {formatINR(hamperTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddCustomHamper}
                className="mt-6 w-full py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4" />
                Add Custom Hamper to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // 13. OUR STORY PAGE & CONTACT PAGE
  // ==========================================================================
  const OurStoryPage = () => (
    <div className="animate-fade-in">
      <section className="bg-[#EAD8D0]/45 border-b border-[#D8C3A5]/50 py-16 lg:py-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#4B3028] font-semibold">
            Our Story • Mumma&apos;s Bakery
          </span>
          <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#30221D] font-medium mt-3 leading-tight">
            Where Homemade Warmth Meets Haute Patisserie.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#30221D]/80 leading-relaxed">
            &ldquo;Every Bite Feels Like Home&rdquo; isn&apos;t merely our tagline — it is the
            standard by which every sponge is whisked, every ganache tempered, and every ribbon
            tied.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#D8C3A5]/60">
            <SafeImage
              src={IMAGES.storyKitchen}
              alt="Mumma's Bakery Artisanal Kitchen"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#30221D] font-medium">
              Honest Ingredients, Unhurried Craft
            </h2>
            <p className="text-sm sm:text-base text-[#30221D]/75 leading-relaxed">
              In an era of industrial premixes and artificial essences, Mumma&apos;s Bakery stands
              for slow, deliberate craftsmanship. We source 70% single-origin Belgian couverture,
              84% cultured butter, organic stone-milled grains, and estate-grown Chikmagalur
              Arabica beans.
            </p>
            <p className="text-sm sm:text-base text-[#30221D]/75 leading-relaxed">
              Our dedicated eggless patisserie line ensures every vegetarian household experiences
              the exact same cloud-like crumb, glossy mirror glaze, and delicate pastry lamination
              without compromise.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Small-Batch Freshness',
              desc: 'We never freeze finished celebration cakes. Your cake enters the oven only after your order is confirmed.'
            },
            {
              title: 'Botanical & Pure Flavours',
              desc: 'Whole Madagascar vanilla pods, Kannauj rosewater, Kashmiri saffron, and seasonal orchard berries.'
            },
            {
              title: 'Heirloom Presentation',
              desc: 'From linen-bound gift trunks to custom calligraphy notes, unboxing Mumma’s Bakery is an occasion in itself.'
            }
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="bg-[#FFFDF9] border border-[#D8C3A5]/55 p-8"
            >
              <h3 className="font-serif-editorial text-2xl text-[#30221D] font-medium">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-[#30221D]/75 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const ContactPage = () => {
    const [submitted, setSubmitted] = useState(false);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20 animate-fade-in">
        <div className="max-w-2xl mb-12">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-medium block mb-2">
            Visit & Connect
          </span>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#30221D] font-medium">
            We&apos;d Love to Bake for You
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#30221D]/75">
            Reach out for wedding cake tastings, bulk corporate gifting inquiries, or custom orders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6 bg-[#FFFDF9] border border-[#D8C3A5]/55 p-7 sm:p-9">
            <div>
              <h3 className="font-serif-editorial text-2xl text-[#30221D]">
                Flagship Patisserie Studio
              </h3>
              <p className="text-xs text-[#30221D]/75 mt-2 flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#4B3028] shrink-0 mt-0.5" />
                Suite 14, Heritage Boulevard, Model Town & Delhi NCR Dispatch Kitchen, India
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#D8C3A5]/45 text-xs text-[#30221D]/85">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#4B3028]" />
                +91 98110 44290 (10:00 AM – 8:30 PM)
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#4B3028]" />
                hello@mummasbakery.in
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#4B3028]" />
                Open Daily: 9:30 AM – 9:30 PM
              </p>
            </div>

            <div className="pt-4">
              <a
                href="https://wa.me/919811044290"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-5 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#30221D] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp Concierge
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#D8C3A5]/55 p-7 sm:p-9">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#4B3028] mx-auto" />
                <h3 className="font-serif-editorial text-3xl text-[#30221D]">
                  Thank You for Writing to Us
                </h3>
                <p className="text-sm text-[#30221D]/75 max-w-md mx-auto">
                  Our patisserie concierge has received your inquiry and will respond within 2
                  business hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                  triggerToast("Inquiry sent to Mumma's Bakery!");
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ananya Sharma"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1.5">
                    Inquiry Type
                  </label>
                  <select className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]">
                    <option>Custom Celebration / Wedding Cake</option>
                    <option>Corporate & Festive Bulk Hampers</option>
                    <option>Tasting Appointment</option>
                    <option>General Feedback or Order Support</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1.5">
                    Message & Event Date
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Share your celebration details, guest count, or flavour preferences..."
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // 14. CHECKOUT PAGE & ORDER CONFIRMATION FLOW
  // ==========================================================================
  const CheckoutPage = () => {
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('New Delhi / NCR');
    const [pincode, setPincode] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [orderConfirmed, setOrderConfirmed] = useState(null);

    if (orderConfirmed) {
      return (
        <div className="max-w-2xl mx-auto px-4 py-16 lg:py-24 text-center animate-fade-in">
          <div className="bg-[#FFFDF9] border border-[#D8C3A5]/65 p-8 sm:p-12">
            <div className="w-14 h-14 bg-[#EAD8D0] text-[#4B3028] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#4B3028] font-semibold">
              Order Confirmed • #{orderConfirmed.orderId}
            </span>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl text-[#30221D] font-medium mt-2">
              Thank You, {orderConfirmed.name}
            </h1>
            <p className="mt-4 text-sm text-[#30221D]/75 leading-relaxed">
              Our ovens are warming up! Your fresh bakes from <strong>Mumma&apos;s Bakery</strong>{' '}
              will be hand-delivered to <strong>{orderConfirmed.city}</strong> with care.
            </p>

            <div className="mt-8 p-5 bg-[#F8F3EB] border border-[#D8C3A5]/50 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#30221D]/65">Amount Paid / Payable:</span>
                <span className="font-semibold text-[#30221D]">
                  {formatINR(orderConfirmed.total)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#30221D]/65">Payment Mode:</span>
                <span className="uppercase font-medium text-[#30221D]">
                  {orderConfirmed.payment}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#30221D]/65">Delivery Address:</span>
                <span className="text-right max-w-xs text-[#30221D]">{orderConfirmed.address}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="mt-8 px-8 py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors"
            >
              Return to Mumma&apos;s Bakery
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 animate-fade-in">
        <div className="mb-8">
          <button
            type="button"
            onClick={() => navigateTo('shop')}
            className="text-xs uppercase tracking-wider text-[#4B3028] inline-flex items-center gap-1.5 mb-2 hover:underline"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Continue Shopping
          </button>
          <h1 className="font-serif-editorial text-4xl text-[#30221D] font-medium">
            Mumma&apos;s Bakery Checkout
          </h1>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const generatedId = 'MB' + Math.floor(100000 + Math.random() * 900000);
            setOrderConfirmed({
              orderId: generatedId,
              name: customerName || 'Valued Guest',
              city,
              address: `${address}, ${city} - ${pincode}`,
              total: cartTotal,
              payment: paymentMethod
            });
            setCart([]);
            setAppliedPromo(null);
          }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          {/* Left Delivery & Payment Form */}
          <div className="lg:col-span-7 space-y-8 bg-[#FFFDF9] border border-[#D8C3A5]/55 p-6 sm:p-9">
            <div>
              <h2 className="font-serif-editorial text-2xl text-[#30221D] mb-4">
                1. Contact & Recipient Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Riya Kapoor"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98110 XXXXX"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1">
                    Email for Order Receipt
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="riya@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D8C3A5]/45">
              <h2 className="font-serif-editorial text-2xl text-[#30221D] mb-4">
                2. Hand-Delivery Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1">
                    Street Address / Apartment / Landmark
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="B-42, Greater Kailash Part II"
                    className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1">
                      City / Region
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                    >
                      <option>New Delhi / NCR</option>
                      <option>Panipat / Haryana</option>
                      <option>Chandigarh Tricity</option>
                      <option>Jaipur (Hampers & Dry Bakes)</option>
                      <option>Mumbai (Hampers & Dry Bakes)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-wider text-[#30221D]/75 block mb-1">
                      PIN Code
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="110048"
                      className="w-full px-3.5 py-2.5 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D8C3A5]/45">
              <h2 className="font-serif-editorial text-2xl text-[#30221D] mb-4">
                3. Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'upi', label: 'UPI (GPay / PhonePe)' },
                  { id: 'card', label: 'Credit / Debit Card' },
                  { id: 'cod', label: 'Cash on Delivery' }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-3.5 border text-xs font-medium text-left flex items-center gap-2 ${
                      paymentMethod === pm.id
                        ? 'bg-[#EAD8D0]/60 border-[#4B3028] text-[#30221D]'
                        : 'bg-[#F8F3EB]/60 border-[#D8C3A5] text-[#30221D]/75'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#4B3028]" />
                    {pm.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFFDF9] border border-[#D8C3A5]/65 p-6 sm:p-8">
              <h2 className="font-serif-editorial text-2xl text-[#30221D] mb-5">Order Summary</h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1 border-b border-[#D8C3A5]/45 pb-5">
                {cart.map((item) => (
                  <div key={item.cartKey} className="flex gap-3.5">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-16 object-cover border border-[#D8C3A5]/40 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#30221D] line-clamp-1">{item.name}</p>
                      <p className="text-[11px] text-[#30221D]/65 mt-0.5">
                        {item.variant} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#30221D]">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="py-4 space-y-2.5 text-xs border-b border-[#D8C3A5]/45">
                <div className="flex justify-between text-[#30221D]/75">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#4B3028] font-medium">
                    <span>Promo Discount (MUMMA10)</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#30221D]/75">
                  <span>White-Glove Delivery</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span>
                </div>
              </div>

              <div className="pt-4 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-widest text-[#30221D]/75 font-semibold">
                  Total Payable
                </span>
                <span className="font-serif-editorial text-3xl font-semibold text-[#30221D]">
                  {formatINR(cartTotal)}
                </span>
              </div>

              <button
                type="submit"
                disabled={cart.length === 0}
                className="mt-6 w-full py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors disabled:opacity-50"
              >
                Place Order • {formatINR(cartTotal)}
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  };

  // ==========================================================================
  // 15. SLIDE-OVER CART DRAWER, WISHLIST DRAWER, QUICK VIEW & MODALS
  // ==========================================================================
  const CartDrawer = () => {
    if (!isCartOpen) return null;
    const remainingForFreeShip = Math.max(0, freeShippingThreshold - cartSubtotal);

    return (
      <div className="fixed inset-0 z-50 flex justify-end bg-[#30221D]/50 backdrop-blur-[2px]">
        <div className="w-full max-w-md bg-[#FFFDF9] h-full flex flex-col shadow-2xl border-l border-[#D8C3A5]/60 animate-fade-in">
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#D8C3A5]/50 flex items-center justify-between">
            <div>
              <h2 className="font-serif-editorial text-2xl text-[#30221D] font-medium">
                Your Patisserie Bag
              </h2>
              <p className="text-[11px] uppercase tracking-widest text-[#4B3028]">
                Mumma&apos;s Bakery • {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-[#30221D] hover:bg-[#EAD8D0]/50"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-6 py-3 bg-[#EAD8D0]/45 border-b border-[#D8C3A5]/40 text-xs text-[#30221D]">
            {remainingForFreeShip === 0 ? (
              <p className="font-medium flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#4B3028]" />
                You&apos;ve unlocked complimentary hand-delivered shipping!
              </p>
            ) : (
              <p>
                Add <strong>{formatINR(remainingForFreeShip)}</strong> more for complimentary
                hand-delivered shipping.
              </p>
            )}
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <ShoppingBag className="w-10 h-10 text-[#D8C3A5] mx-auto mb-3" />
                <p className="font-serif-editorial text-2xl text-[#30221D]">Your bag is empty</p>
                <p className="text-xs text-[#30221D]/65 mt-1">
                  Explore our freshly baked cakes, cheesecakes, and hampers.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('shop');
                  }}
                  className="mt-6 px-6 py-3 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.18em]"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-4 pb-5 border-b border-[#D8C3A5]/35 last:border-none"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover border border-[#D8C3A5]/40 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h4 className="font-serif-editorial text-lg leading-snug text-[#30221D] font-medium">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeCartItem(item.cartKey)}
                        className="text-[#30221D]/45 hover:text-[#8B3A3A] p-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#4B3028] mt-0.5">{item.variant}</p>

                    {item.customDetails && (
                      <div className="mt-1.5 p-2 bg-[#F8F3EB] text-[10px] text-[#30221D]/80 space-y-0.5">
                        {Object.entries(item.customDetails).map(([k, v]) => (
                          <div key={k} className="truncate">
                            <strong>{k}:</strong> {v}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#D8C3A5] bg-[#F8F3EB]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, -1)}
                          className="px-2 py-1 text-[#30221D] hover:bg-[#EAD8D0]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, 1)}
                          className="px-2 py-1 text-[#30221D] hover:bg-[#EAD8D0]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-serif-editorial text-lg font-semibold text-[#30221D]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#F8F3EB] border-t border-[#D8C3A5]/60 space-y-4">
              {/* Promo Code */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="Promo code (try MUMMA10)"
                  className="flex-1 px-3 py-2 bg-[#FFFDF9] border border-[#D8C3A5] text-xs uppercase tracking-wider focus:outline-none focus:border-[#4B3028]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (promoCode === 'MUMMA10') {
                      setAppliedPromo('MUMMA10');
                      triggerToast('Code MUMMA10 applied for 10% off!');
                    } else {
                      triggerToast('Try code MUMMA10 for 10% off');
                    }
                  }}
                  className="px-4 py-2 bg-[#30221D] text-[#FFFDF9] text-[11px] uppercase tracking-widest"
                >
                  Apply
                </button>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#30221D]/75">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#4B3028] font-medium">
                    <span>Discount (MUMMA10)</span>
                    <span>-{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#30221D]/75">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-[#D8C3A5]/50">
                  <span className="uppercase tracking-widest font-semibold text-[#30221D]">
                    Total
                  </span>
                  <span className="font-serif-editorial text-2xl font-semibold text-[#30221D]">
                    {formatINR(cartTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('checkout');
                }}
                className="w-full py-4 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D] transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Quick View Modal
  const QuickViewModal = () => {
    if (!quickViewProduct) return null;
    const [variantIdx, setVariantIdx] = useState(0);
    const activeVariant = quickViewProduct.variants[variantIdx] || quickViewProduct.variants[0];

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#30221D]/60 backdrop-blur-[2px]">
        <div className="bg-[#FFFDF9] border border-[#D8C3A5] max-w-3xl w-full overflow-hidden shadow-2xl animate-fade-in relative">
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#FFFDF9]/90 border border-[#D8C3A5] flex items-center justify-center text-[#30221D] hover:bg-[#4B3028] hover:text-[#FFFDF9]"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-square bg-[#F8F3EB]">
              <SafeImage
                src={quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#4B3028] font-semibold">
                  {quickViewProduct.subcategory}
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#30221D] font-medium mt-1">
                  {quickViewProduct.name}
                </h3>
                <p className="font-serif-editorial text-2xl text-[#4B3028] font-semibold mt-2">
                  {formatINR(activeVariant.price)}
                </p>
                <p className="text-xs text-[#30221D]/75 leading-relaxed mt-3">
                  {quickViewProduct.description}
                </p>

                <div className="mt-5">
                  <span className="text-[10px] uppercase tracking-widest text-[#30221D]/65 block mb-2">
                    Select Size
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.variants.map((v, i) => (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setVariantIdx(i)}
                        className={`px-3 py-1.5 text-xs border ${
                          variantIdx === i
                            ? 'bg-[#4B3028] text-[#FFFDF9] border-[#4B3028]'
                            : 'bg-[#F8F3EB] text-[#30221D] border-[#D8C3A5]'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D8C3A5]/45 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart({
                      productId: quickViewProduct.id,
                      name: quickViewProduct.name,
                      image: quickViewProduct.images[0],
                      variant: activeVariant.label,
                      price: activeVariant.price,
                      quantity: 1
                    });
                    setQuickViewProduct(null);
                  }}
                  className="w-full py-3.5 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#30221D]"
                >
                  Add to Bag • {formatINR(activeVariant.price)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const prod = quickViewProduct;
                    setQuickViewProduct(null);
                    navigateTo('product', { product: prod });
                  }}
                  className="w-full py-2.5 text-xs uppercase tracking-widest text-[#4B3028] hover:underline"
                >
                  View Full Product Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Wishlist Drawer
  const WishlistDrawer = () => {
    if (!isWishlistOpen) return null;
    const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

    return (
      <div className="fixed inset-0 z-50 flex justify-end bg-[#30221D]/50 backdrop-blur-[2px]">
        <div className="w-full max-w-md bg-[#FFFDF9] h-full flex flex-col shadow-2xl border-l border-[#D8C3A5]/60 animate-fade-in">
          <div className="px-6 py-5 border-b border-[#D8C3A5]/50 flex items-center justify-between">
            <div>
              <h2 className="font-serif-editorial text-2xl text-[#30221D]">Saved Favourites</h2>
              <p className="text-[11px] uppercase tracking-widest text-[#4B3028]">
                {savedProducts.length} Saved Bakes
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 text-[#30221D] hover:bg-[#EAD8D0]/50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {savedProducts.length === 0 ? (
              <div className="text-center py-16">
                <Heart className="w-10 h-10 text-[#D8C3A5] mx-auto mb-3" />
                <p className="font-serif-editorial text-2xl text-[#30221D]">No saved items yet</p>
                <p className="text-xs text-[#30221D]/65 mt-1">
                  Tap the heart icon on any cake or hamper to save it here.
                </p>
              </div>
            ) : (
              savedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-4 border-b border-[#D8C3A5]/40 items-center"
                >
                  <SafeImage
                    src={item.images[0]}
                    alt={item.name}
                    className="w-16 h-20 object-cover border border-[#D8C3A5]/40"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif-editorial text-lg text-[#30221D] line-clamp-1">
                      {item.name}
                    </h4>
                    <span className="text-xs font-semibold text-[#4B3028] block mt-0.5">
                      {formatINR(item.variants[0].price)}
                    </span>
                    <div className="mt-2 flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          handleAddToCart({
                            productId: item.id,
                            name: item.name,
                            image: item.images[0],
                            variant: item.variants[0].label,
                            price: item.variants[0].price,
                            quantity: 1
                          });
                          setIsWishlistOpen(false);
                        }}
                        className="text-[11px] uppercase tracking-wider font-semibold text-[#4B3028] underline"
                      >
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        className="text-[11px] uppercase tracking-wider text-[#30221D]/55 hover:text-[#8B3A3A]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  // Mobile Slide-Out Navigation Drawer
  const MobileMenuDrawer = () => {
    if (!isMobileMenuOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex bg-[#30221D]/55 backdrop-blur-[2px] lg:hidden">
        <div className="w-80 max-w-[85vw] bg-[#FFFDF9] h-full flex flex-col justify-between p-6 shadow-2xl animate-fade-in">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#D8C3A5]/50">
              <BrandLogo size="sm" onClick={() => navigateTo('home')} />
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-[#30221D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col space-y-4">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Shop All Collections', page: 'shop', category: 'All' },
                { label: 'Customised Cakes Studio', page: 'custom-cakes' },
                { label: 'Customised Hampers Builder', page: 'hampers' },
                { label: 'Our Story', page: 'story' },
                { label: 'Contact & Tastings', page: 'contact' }
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() =>
                    navigateTo(item.page, item.category ? { category: item.category } : {})
                  }
                  className="text-left font-serif-editorial text-2xl text-[#30221D] hover:text-[#4B3028] py-1 border-b border-[#D8C3A5]/25"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-6">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#4B3028] font-semibold block mb-2.5">
                Categories
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => navigateTo('shop', { category: c.id })}
                    className="text-left text-xs text-[#30221D]/80 py-1 hover:text-[#4B3028]"
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#D8C3A5]/50 text-xs text-[#30221D]/70">
            <p className="font-serif-editorial italic text-base text-[#30221D]">
              &ldquo;Made with Mumma&apos;s Love.&rdquo;
            </p>
            <p className="mt-1">Daily Delivery: 9:30 AM – 9:30 PM</p>
          </div>
        </div>
      </div>
    );
  };

  // Account & Legal Modals
  const UtilityModals = () => {
    if (isAccountOpen) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#30221D]/55 backdrop-blur-[2px]">
          <div className="bg-[#FFFDF9] border border-[#D8C3A5] max-w-md w-full p-7 sm:p-8 relative animate-fade-in">
            <button
              type="button"
              onClick={() => setIsAccountOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-[#30221D]"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#4B3028] font-semibold">
              Mumma&apos;s Circle
            </span>
            <h3 className="font-serif-editorial text-3xl text-[#30221D] mt-1">
              Welcome Back
            </h3>
            <p className="text-xs text-[#30221D]/70 mt-1">
              Sign in to track your fresh cake deliveries and saved celebration dates.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsAccountOpen(false);
                triggerToast("Signed in to Mumma's Bakery Circle!");
              }}
              className="mt-6 space-y-4"
            >
              <input
                type="email"
                required
                placeholder="Email address"
                className="w-full px-3.5 py-3 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
              />
              <input
                type="password"
                required
                placeholder="Password"
                className="w-full px-3.5 py-3 bg-[#F8F3EB] border border-[#D8C3A5] text-xs focus:outline-none focus:border-[#4B3028]"
              />
              <button
                type="submit"
                className="w-full py-3.5 bg-[#4B3028] text-[#FFFDF9] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#30221D]"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      );
    }

    if (legalModal) {
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#30221D]/55 backdrop-blur-[2px]">
          <div className="bg-[#FFFDF9] border border-[#D8C3A5] max-w-lg w-full p-7 relative animate-fade-in">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 p-1.5 text-[#30221D]"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-serif-editorial text-3xl text-[#30221D]">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <div className="mt-4 text-xs text-[#30221D]/75 space-y-3 leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    At Mumma&apos;s Bakery, we respect your personal privacy. Contact information,
                    delivery addresses, and celebration dates are used strictly to bake, personalise,
                    and hand-deliver your orders.
                  </p>
                  <p>
                    We never sell or rent patron information to third-party marketers. All digital
                    payments are processed via PCI-DSS compliant encrypted gateways.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All celebration cakes and hampers at Mumma&apos;s Bakery are handcrafted fresh to
                    order. Customised tiered cakes require 24–48 hours advance notice.
                  </p>
                  <p>
                    Because our patisserie creations contain zero artificial preservatives, please
                    refrigerate cream-based cakes immediately upon arrival and bring to room
                    temperature 20 minutes prior to serving.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // ==========================================================================
  // 16. EDITORIAL LUXURY FOOTER (#30221D)
  // ==========================================================================
  const Footer = () => (
    <footer className="bg-[#30221D] text-[#FFFDF9] border-t border-[#4B3028]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo light onClick={() => navigateTo('home')} />
            <p className="text-sm text-[#FFFDF9]/75 leading-relaxed max-w-sm">
              Handcrafted luxury patisserie inspired by homemade warmth. Small-batch cakes,
              slow-baked cheesecakes, and heirloom gifting experiences baked with Belgian couverture
              and Mumma&apos;s love.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#D8C3A5]/40 text-xs text-[#EAD8D0] hover:bg-[#D8C3A5] hover:text-[#30221D] transition-colors"
              >
                <Camera className="w-3.5 h-3.5" />
                Instagram
              </a>
              <a
                href="https://wa.me/919811044290"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#D8C3A5]/40 text-xs text-[#EAD8D0] hover:bg-[#D8C3A5] hover:text-[#30221D] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#D8C3A5] font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FFFDF9]/80">
              <li>
                <button type="button" onClick={() => navigateTo('home')} className="hover:text-[#EAD8D0]">
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('shop', { category: 'All' })}
                  className="hover:text-[#EAD8D0]"
                >
                  Shop All Bakes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('custom-cakes')}
                  className="hover:text-[#EAD8D0]"
                >
                  Customised Cakes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('hampers')}
                  className="hover:text-[#EAD8D0]"
                >
                  Curated Hampers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('story')} className="hover:text-[#EAD8D0]">
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="hover:text-[#EAD8D0]"
                >
                  Contact & Tastings
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: All 6 Product Categories */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#D8C3A5] font-semibold mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FFFDF9]/80">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo('shop', { category: cat.id })}
                    className="hover:text-[#EAD8D0]"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Studio */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#D8C3A5] font-semibold mb-4">
              Patisserie Studio
            </h4>
            <ul className="space-y-3 text-xs text-[#FFFDF9]/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D8C3A5] shrink-0 mt-0.5" />
                <span>Suite 14, Heritage Boulevard, Model Town & Delhi NCR Dispatch Kitchen</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D8C3A5] shrink-0" />
                <span>+91 98110 44290</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D8C3A5] shrink-0" />
                <span>hello@mummasbakery.in</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D8C3A5] shrink-0" />
                <span>Mon – Sun: 9:30 AM – 9:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-14 pt-8 border-t border-[#FFFDF9]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFDF9]/60">
          <p>
            © {new Date().getFullYear()} Mumma&apos;s Bakery. All Rights Reserved. Made with
            Mumma&apos;s Love.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#EAD8D0]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-[#EAD8D0]"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );

  // ==========================================================================
  // 17. MAIN RENDER ORCHESTRATION
  // ==========================================================================
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EB] text-[#30221D] selection:bg-[#4B3028] selection:text-[#FFFDF9]">
      <FontAndStyleInjector />

      {/* Sticky Top Header */}
      <Header />

      {/* Dynamic Multi-Page Viewport */}
      <main className="flex-1">
        {activePage === 'home' && <HomePage />}
        {activePage === 'shop' && <ShopPage />}
        {activePage === 'product' && <ProductDetailPage />}
        {activePage === 'custom-cakes' && <CustomCakesStudioPage />}
        {activePage === 'hampers' && <CustomHampersPage />}
        {activePage === 'story' && <OurStoryPage />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'checkout' && <CheckoutPage />}
      </main>

      {/* Luxury Editorial Footer */}
      <Footer />

      {/* Interactive Drawers & Modals */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <MobileMenuDrawer />
      <UtilityModals />

      {/* Subtle Floating Confirmation Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#30221D] text-[#FFFDF9] border border-[#D8C3A5]/50 px-5 py-3 shadow-xl flex items-center gap-2.5 text-xs tracking-wide animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#EAD8D0] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}