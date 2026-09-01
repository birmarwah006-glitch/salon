// AESTHERA Full Site CMS Management & Persistence Service

const STORAGE_KEY = 'aesthera_full_cms_v2';
const AUTH_KEY = 'aesthera_admin_token';
const API_URL = '/api/cms';

// Default initial state for all sections
export const defaultCMSData = {
  hero: {
    heading: "Luxurious\nHair Salon",
    description: "Discover the art of natural curls and custom dry sculpting at AESTHERA. Our premium curl treatments offer volume, hydration, and definition that blend flawlessly with your natural texture.",
    image: "/assets/artist/artist-reference-01.png",
    fallbackImage: "/aesthera_trio_curls.png",
    ctaText: "Book Session",
    whatsappMessage: "Hi AESTHERA, I would like to book a salon session."
  },
  general: {
    salonName: "AESTHERA",
    tagline: "Luxury Curly Hair Studio",
    phone: "+91 80803 42237",
    whatsappPhone: "918080342237",
    address: "[NEW ADDRESS]",
    hours: "Tue - Sat: 9:00 AM - 7:00 PM | Sun: 10:00 AM - 4:00 PM",
    email: "concierge@aestheracurls.com"
  },
  portfolio: [
    {
      id: "ref-01",
      title: "Artist Work Reference 01",
      description: "Signature dry sculpting and natural volume enhancement",
      image: "/assets/artist/artist-reference-01.png",
      fallbackImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      order: 1,
      enabled: true
    },
    {
      id: "ref-02",
      title: "Artist Work Reference 02",
      description: "Moisture-lock hydration and crown shape definition",
      image: "/assets/artist/artist-reference-02.png",
      fallbackImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      order: 2,
      enabled: true
    },
    {
      id: "ref-03",
      title: "Artist Work Reference 03",
      description: "Botanical steam therapy finish enhancing natural shine and spring",
      image: "/assets/artist/artist-reference-03.png",
      fallbackImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      order: 3,
      enabled: true
    },
    {
      id: "ref-04",
      title: "Artist Work Reference 04",
      description: "Custom botanical gloss and texture sculpting",
      image: "/assets/artist/artist-reference-04.png",
      fallbackImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      order: 4,
      enabled: true
    }
  ],
  reels: [
    {
      id: "Dbz69WRut12",
      title: "Studio Reel 01",
      reelId: "Dbz69WRut12",
      url: "https://www.instagram.com/reel/Dbz69WRut12/",
      embedUrl: "https://www.instagram.com/reel/Dbz69WRut12/embed/",
      caption: "DevaCut Dry Sculpt Transformation ✨",
      order: 1,
      enabled: true
    },
    {
      id: "DcD5K-7K-Fo",
      title: "Studio Reel 02",
      reelId: "DcD5K-7K-Fo",
      url: "https://www.instagram.com/reel/DcD5K-7K-Fo/",
      embedUrl: "https://www.instagram.com/reel/DcD5K-7K-Fo/embed/",
      caption: "Scalp Steam Detox & Micro-Mist Magic 🧖‍♀️",
      order: 2,
      enabled: true
    },
    {
      id: "DcDmqbPu4Wn",
      title: "Studio Reel 03",
      reelId: "DcDmqbPu4Wn",
      url: "https://www.instagram.com/reel/DcDmqbPu4Wn/",
      embedUrl: "https://www.instagram.com/reel/DcDmqbPu4Wn/embed/",
      caption: "Pintura Highlights on 4A Coils ☀️",
      order: 3,
      enabled: true
    },
    {
      id: "DafqQnxqLG7",
      title: "Studio Reel 04",
      reelId: "DafqQnxqLG7",
      url: "https://www.instagram.com/reel/DafqQnxqLG7/",
      embedUrl: "https://www.instagram.com/reel/DafqQnxqLG7/embed/",
      caption: "Squish-To-Condish Technique Lesson 💦",
      order: 4,
      enabled: true
    }
  ],
  transformations: [
    {
      id: "trans-01",
      title: "Artist Reference Portfolio 01",
      beforeImage: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
      afterImage: "/assets/artist/artist-reference-01.png",
      description: "Precision dry sculpting technique celebrating natural hair volume and soft framing.",
      order: 1,
      enabled: true
    },
    {
      id: "trans-02",
      title: "Artist Reference Portfolio 02",
      beforeImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
      afterImage: "/assets/artist/artist-reference-02.png",
      description: "Moisture-lock hydration and crown shape definition.",
      order: 2,
      enabled: true
    },
    {
      id: "trans-03",
      title: "Artist Reference Portfolio 03",
      beforeImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      afterImage: "/assets/artist/artist-reference-03.png",
      description: "Botanical steam therapy finish enhancing natural shine and spring.",
      order: 3,
      enabled: true
    },
    {
      id: "trans-04",
      title: "Artist Reference Portfolio 04",
      beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      afterImage: "/assets/artist/artist-reference-04.png",
      description: "Custom botanical gloss and texture sculpting.",
      order: 4,
      enabled: true
    }
  ],
  services: [
    {
      id: "cut-1",
      category: "cuts",
      title: "Aesthera Signature Dry Curl Sculpt",
      duration: "90 min",
      popular: true,
      curlTypes: "Types 2A to 4C",
      description: "Our premier custom dry-cut performed ringlet by ringlet in your natural curl state, followed by a botanical detox wash, hydrating squish-to-condish ritual, and hooded diffuser set.",
      includes: ["100% Dry Cut Consultation", "Scalp Detox Wash & Steam", "Custom Styling Roadmap"],
      order: 1,
      enabled: true
    },
    {
      id: "cut-2",
      category: "cuts",
      title: "DevaCut Precision Transformation",
      duration: "105 min",
      popular: false,
      curlTypes: "Types 3A to 3C",
      description: "Certified DevaCut technique designed for optimal volume, weight removal, and ringlet spring. Includes customized curl coaching.",
      includes: ["Deva Dry Sculpting", "No-Poo Cleansing Ritual", "Curl Definition Lesson"],
      order: 2,
      enabled: true
    },
    {
      id: "cut-3",
      category: "cuts",
      title: "Rëzo Curl Cut & Bounce",
      duration: "120 min",
      popular: false,
      curlTypes: "Types 3C to 4C",
      description: "Specialized Rëzo dry-cut technique focusing on creating symmetry and 360-degree volume without reducing hair length.",
      includes: ["Rëzo Volume Sculpting", "Deep Steam Moisture Surge", "Finger-Coiling Finish"],
      order: 3,
      enabled: true
    },
    {
      id: "treat-1",
      category: "treatments",
      title: "Royal Organic Steam & Scalp Detox",
      duration: "60 min",
      popular: true,
      curlTypes: "All Textures & Scalp Types",
      description: "Deep cleansing apple cider vinegar scrub with warm micro-mist steam therapy to unclog follicles, remove product build-up, and stimulate growth.",
      includes: ["Exfoliating Scalp Scrub", "Warm Botanical Steam", "Cooling Peppermint Massage"],
      order: 4,
      enabled: true
    },
    {
      id: "treat-2",
      category: "treatments",
      title: "Protein-Moisture Balance Surge",
      duration: "45 min",
      popular: false,
      curlTypes: "High Porosity / Damaged Curls",
      description: "Targeted vegan keratin and amino acid mask designed to repair heat/color damage and elasticity in brittle curls.",
      includes: ["Porosity Analysis", "Amino Acid Restorative Mask", "Cold Rinse Sealant"],
      order: 5,
      enabled: true
    },
    {
      id: "col-1",
      category: "color",
      title: "Hand-Painted Pintura Curl Highlights",
      duration: "150 min",
      popular: true,
      curlTypes: "Types 2B to 4A",
      description: "Hand-painted color technique placed precisely where light hits your curls. Ammonia-free formulas keep your curl pattern completely intact.",
      includes: ["Custom Color Placement", "Ammonia-Free Lightener", "Bonding Moisture Gloss"],
      order: 6,
      enabled: true
    },
    {
      id: "col-2",
      category: "color",
      title: "Botanical Curl Gloss & Shine Glaze",
      duration: "45 min",
      popular: false,
      curlTypes: "All Textures",
      description: "Transparent or tinted conditioning shine treatment that smooths the hair cuticle, eliminates frizz, and enhances color vibrancy.",
      includes: ["High-Shine Glaze", "Deep Hydration Seal", "Diffuser Style"],
      order: 7,
      enabled: true
    },
    {
      id: "evt-1",
      category: "event",
      title: "Aesthera Bridal & Crown Updo",
      duration: "90 min",
      popular: true,
      curlTypes: "Types 2A to 4C",
      description: "Sculpted romantic updos, crown braids, or half-up designs celebrating your natural texture for weddings, galas, and photoshoots.",
      includes: ["Trial Run Option", "Curl Pinning & Veil Setting", "24hr Hold Moisture Spray"],
      order: 8,
      enabled: true
    }
  ]
};

const listeners = new Set();

export const subscribeCMS = (callback) => {
  listeners.add(callback);
  return () => listeners.delete(callback);
};

const notifyListeners = (data) => {
  listeners.forEach(cb => cb(data));
};

// WhatsApp Link Generator
export const getWhatsAppBookingLink = (customMessage) => {
  const phone = "918080342237";
  const defaultMsg = "Hi AESTHERA, I would like to book a salon session.";
  const msg = customMessage || defaultMsg;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
};

// Get Full CMS State
export const getCMSData = async () => {
  try {
    const res = await fetch(API_URL);
    if (res.ok) {
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        console.warn('API returned non-JSON:', text);
        throw new Error('API returned invalid JSON');
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      notifyListeners(data);
      return data;
    }
  } catch (e) {
    // API offline or error, fallback to local storage
  }

  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      notifyListeners(parsed);
      return parsed;
    } catch {}
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCMSData));
  notifyListeners(defaultCMSData);
  return defaultCMSData;
};

// Save Entire CMS Data
export const saveCMSData = async (updatedData) => {
  // Sync to browser localStorage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  notifyListeners(updatedData);

  // Sync to API backend
  try {
    const token = localStorage.getItem(AUTH_KEY);
    await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(updatedData)
    });
  } catch (e) {
    console.warn('API sync deferred:', e);
  }

  return updatedData;
};

// Authentication Helpers
export const verifyAdminLogin = async (password) => {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(AUTH_KEY, data.token);
      return { success: true, token: data.token };
    }
  } catch (e) {
    // Fallback authentication check against environment variable or demo secret
  }

  // Fallback check (default: aesthera2026 or VITE_ADMIN_PASSWORD)
  const expectedPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'aesthera2026';
  if (password === expectedPassword) {
    const token = `aesthera-admin-${Date.now()}`;
    localStorage.setItem(AUTH_KEY, token);
    return { success: true, token };
  }

  return { success: false, error: 'Invalid admin credentials' };
};

export const isAdminAuthenticated = () => {
  const token = localStorage.getItem(AUTH_KEY);
  return Boolean(token);
};

export const logoutAdmin = () => {
  localStorage.removeItem(AUTH_KEY);
};
