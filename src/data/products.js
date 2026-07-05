const products = [
  // ================= SMARTWATCHES =================

  {
    id: 1,
    name: "Nova Smartwatch X1",
    category: "Smartwatch",
    price: 2999,
    originalPrice: 3999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600",
    description:
      "1.96-inch AMOLED display with Bluetooth calling, heart rate monitoring, SpO2 tracking, and up to 7 days of battery life.",

    specifications: {
      Display: "1.96-inch AMOLED",
      Battery: "7 Days",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Black",
    },
  },

  {
    id: 2,
    name: "Pulse Fit Pro",
    category: "Smartwatch",
    price: 3999,
    originalPrice: 4999,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600",
    description:
      "Premium fitness smartwatch with heart rate, SpO2, sleep tracking and over 100 sports modes.",

    specifications: {
      Display: "1.85-inch HD",
      Battery: "8 Days",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Silver",
    },
  },

  {
    id: 3,
    name: "Vision Watch S",
    category: "Smartwatch",
    price: 4999,
    originalPrice: 6499,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description:
      "Luxury smartwatch featuring an AMOLED display, premium metal body, and advanced fitness tracking.",

    specifications: {
      Display: "2.0-inch AMOLED",
      Battery: "10 Days",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Space Grey",
    },
  },

  {
    id: 4,
    name: "Zen Smart Active",
    category: "Smartwatch",
    price: 2499,
    originalPrice: 3499,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1579586337278-3f436f25d4d6?w=600",
    description:
      "Lightweight smartwatch with built-in fitness tracking, GPS support and long battery life.",

    specifications: {
      Display: "1.83-inch LCD",
      Battery: "7 Days",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Black",
    },
  },
    // ================= EARBUDS =================

  {
    id: 5,
    name: "AirPods Pro Max",
    category: "Earbuds",
    price: 1999,
    originalPrice: 2999,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
    description:
      "True wireless earbuds with Environmental Noise Cancellation (ENC), deep bass, crystal-clear calling, and up to 40 hours of playback.",

    specifications: {
      Driver: "13mm Dynamic Driver",
      Battery: "40 Hours",
      Bluetooth: "5.2",
      Warranty: "1 Year",
      Color: "White",
    },
  },

  {
    id: 6,
    name: "Echo Buds Neo",
    category: "Earbuds",
    price: 2499,
    originalPrice: 3499,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
    description:
      "Gaming earbuds with ultra-low latency mode, ENC calling, fast charging, and rich stereo sound.",

    specifications: {
      Driver: "10mm Dynamic Driver",
      Battery: "42 Hours",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Black",
    },
  },

  {
    id: 7,
    name: "Aura Pods X",
    category: "Earbuds",
    price: 1499,
    originalPrice: 2299,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600",
    description:
      "Affordable wireless earbuds featuring punchy bass, instant pairing, and Type-C fast charging.",

    specifications: {
      Driver: "10mm Driver",
      Battery: "35 Hours",
      Bluetooth: "5.2",
      Warranty: "1 Year",
      Color: "Black",
    },
  },

  {
    id: 8,
    name: "BeatAir Lite",
    category: "Earbuds",
    price: 2799,
    originalPrice: 3799,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1606741965326-cb990ae01bb2?w=600",
    description:
      "Premium earbuds with Active Noise Cancellation, crystal-clear calls, and immersive audio quality.",

    specifications: {
      Driver: "12mm Dynamic Driver",
      Battery: "45 Hours",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Blue",
    },
  },
    // ================= SPEAKERS =================

  {
    id: 9,
    name: "Boom Speaker",
    category: "Speaker",
    price: 3499,
    originalPrice: 4999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600",
    description:
      "Portable Bluetooth speaker with immersive stereo sound, deep bass, IPX7 water resistance, and long-lasting battery life.",

    specifications: {
      Output: "30W Stereo",
      Battery: "10 Hours",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Black",
    },
  },

  {
    id: 10,
    name: "Bass Cube",
    category: "Speaker",
    price: 2299,
    originalPrice: 2999,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=600",
    description:
      "Compact Bluetooth speaker delivering powerful bass, clear vocals, and seamless wireless connectivity.",

    specifications: {
      Output: "20W",
      Battery: "12 Hours",
      Bluetooth: "5.2",
      Warranty: "1 Year",
      Color: "Grey",
    },
  },

  {
    id: 11,
    name: "Wave Mini",
    category: "Speaker",
    price: 1799,
    originalPrice: 2499,
    rating: 4.3,
    image:
      "https://images.unsplash.com/photo-1512446733611-9099a758e7b0?w=600",
    description:
      "Lightweight portable speaker with balanced sound, compact design, and USB Type-C fast charging.",

    specifications: {
      Output: "15W",
      Battery: "8 Hours",
      Bluetooth: "5.1",
      Warranty: "1 Year",
      Color: "Black",
    },
  },

  {
    id: 12,
    name: "Thunder Box",
    category: "Speaker",
    price: 4499,
    originalPrice: 5999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
    description:
      "High-performance party speaker featuring booming bass, RGB lighting, and wireless stereo pairing.",

    specifications: {
      Output: "50W",
      Battery: "15 Hours",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Black",
    },
  },  // ================= HEADPHONES =================

  {
    id: 13,
    name: "Elite Headphones",
    category: "Headphones",
    price: 4499,
    originalPrice: 5999,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description:
      "Premium over-ear wireless headphones with Active Noise Cancellation, deep bass, and exceptional comfort for long listening sessions.",

    specifications: {
      Driver: "40mm Dynamic Driver",
      Battery: "60 Hours",
      Bluetooth: "5.3",
      Warranty: "1 Year",
      Color: "Black",
    },
  },

  {
    id: 14,
    name: "Storm Audio Pro",
    category: "Headphones",
    price: 3499,
    originalPrice: 4799,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
    description:
      "Comfortable wireless headphones with immersive sound, foldable design, and all-day battery backup.",

    specifications: {
      Driver: "40mm Dynamic Driver",
      Battery: "50 Hours",
      Bluetooth: "5.2",
      Warranty: "1 Year",
      Color: "Grey",
    },
  },

  {
    id: 15,
    name: "Fusion Beats",
    category: "Headphones",
    price: 2599,
    originalPrice: 3599,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1505740106531-4243f3831c78?w=600",
    description:
      "Lightweight foldable wireless headphones with balanced audio, fast charging, and ergonomic ear cushions.",

    specifications: {
      Driver: "40mm Driver",
      Battery: "45 Hours",
      Bluetooth: "5.2",
      Warranty: "1 Year",
      Color: "Blue",
    },
  },

  {
    id: 16,
    name: "Echo Studio Max",
    category: "Headphones",
    price: 5299,
    originalPrice: 6999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600",
    description:
      "Flagship studio-quality wireless headphones with premium sound, hybrid ANC, and ultra-long battery life.",

    specifications: {
      Driver: "50mm Studio Driver",
      Battery: "70 Hours",
      Bluetooth: "5.3",
      Warranty: "2 Years",
      Color: "Black",
    },
  },
];

export default products;