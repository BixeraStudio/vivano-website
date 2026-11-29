/* ==========================================================================
   VIVANO GRILL — Restaurant Config & Authentic Supplied Menu Data
   All business facts, address, phone, ratings, external URLs, and menu prices
   come directly from the supplied Vivano Grill details.
   ========================================================================== */
(function (global) {
  'use strict';

  var DEFAULT_CONFIG = {
    name: 'VIVANO GRILL',
    tagline: 'Multi-Cuisine Dining · Chinese · North Indian · Biryani · BBQ & Seafood',
    address: 'Dr Bholanath Chakraborty Sarani, Belepole, Shibpur, Howrah, West Bengal 711104, India',
    addressSecondary: 'D Block, Bipanan Kendra, Bholanath Sarani, Canal Road, Shibpur, Howrah',
    phone: '+91 7439844855',
    phoneTel: '+917439844855',
    contactEmail: '',
    openingHoursDisplay: 'Open · Closes 10:30 PM',
    openingScheduleNote: 'Closing time supplied as 10:30 PM. Full weekly hours can be updated by the restaurant admin.',
    openHour24: 12,
    closeHour24: 22.5,
    priceRangePerPerson: '₹200–1,000 (Cost for Two ~₹450)',
    SWIGGY_RESTAURANT_URL: 'https://www.swiggy.com/city/kolkata/vivano-grill-shibpur-howrah-rest637665',
    ZOMATO_RESTAURANT_URL: 'https://www.zomato.com/kolkata/vivano-grill-2-shibpur-howrah',
    ZOMATO_ORDER_URL: 'https://www.zomato.com/kolkata/vivano-grill-2-shibpur-howrah/order',
    DISTRICT_BOOK_URL: 'https://www.district.in/dining/kolkata/vivano-grill-2-shibpur-howrah/book',
    EAZYDINER_BOOK_URL: 'https://www.eazydiner.com/howrah/vivano-grill-shibpur-howrah-howrah-704060',
    FACEBOOK_URL: 'https://www.facebook.com/vivanogrill2019/',
    GOOGLE_MAPS_URL: 'https://www.google.com/maps/place/vivano+grill/data=!4m2!3m1!1s0x3a027992d1b3c993:0x34f0824022f0db8a',
    GOOGLE_MAPS_EMBED_URL: 'https://www.google.com/maps?q=Vivano+Grill,+Dr+Bholanath+Chakraborty+Sarani,+Belepole,+Shibpur,+Howrah,+West+Bengal+711104&output=embed',
    ratings: [
      {
        platform: 'Google',
        score: '4.1',
        outOf: '5',
        countText: '2,977 reviews',
        url: 'https://www.google.com/maps/place/vivano+grill/data=!4m2!3m1!1s0x3a027992d1b3c993:0x34f0824022f0db8a',
        note: 'Diners highlight flavorful food, wide multi-cuisine variety, pleasant ambiance, and reasonable prices.'
      },
      {
        platform: 'Swiggy',
        score: '4.3',
        outOf: '5',
        countText: '627 reviews',
        url: 'https://www.swiggy.com/city/kolkata/vivano-grill-shibpur-howrah-rest637665',
        note: 'Popular items include Vegetable Pulao, Paneer Butter Masala, Chicken Tikka Kebab & Chicken Bharta.'
      },
      {
        platform: 'Zomato',
        score: '4.0',
        outOf: '5',
        countText: '76 votes',
        url: 'https://www.zomato.com/kolkata/vivano-grill-2-shibpur-howrah',
        note: 'Chinese, North Indian, Biryani, Continental, BBQ & Seafood in Shibpur, Howrah.'
      },
      {
        platform: 'Facebook',
        score: '4.6',
        outOf: '5',
        countText: '9 votes · 1.8K+ followers',
        url: 'https://www.facebook.com/vivanogrill2019/',
        note: 'Official Vivano Grill page featuring in-store pickup and dining updates.'
      }
    ],
    deliverySettings: {
      taxRatePercent: 5,
      deliveryFee: 40,
      freeDeliveryThreshold: 699,
      allowCOD: true,
      allowPickupPay: true
    },
    paymentSettings: {
      razorpayKeyId: '',
      razorpayModeLabel: 'Static Mode (Configure Razorpay Key ID + Backend Verification Endpoint in Admin)',
      upiNote: 'UPI, Cards, Net Banking & Wallets require an authorised Razorpay Key ID and backend order verification.'
    },
    reservationSettings: {
      maxGuestsPerBooking: 16,
      totalSeatsPerSlot: 40,
      slots: ['12:30 PM', '01:30 PM', '02:30 PM', '06:30 PM', '07:30 PM', '08:30 PM', '09:30 PM'],
      seatingAreas: ['Main Dining Hall', 'Family Booth', 'Celebration Corner', 'No Preference']
    },
    coupons: [
      { code: 'VIVANO10', type: 'percent', value: 10, minOrder: 499, active: true, description: '10% off direct orders above ₹499 (admin configurable)' }
    ],
    content: {
      heroEyebrow: 'Belepole, Shibpur · Howrah',
      heroTitle: 'Bold Flavours, Crafted Across <span>Six Kitchens</span>',
      heroLead: 'From wok-tossed Indo-Chinese classics and smoky tandoor kebabs to fragrant saffron biryani, Bengal Vetki seafood, and rich North Indian curries — served in a warm red-and-black dining space in Shibpur.',
      aboutIntro: 'Vivano Grill is a multi-cuisine dining destination located on Dr Bholanath Chakraborty Sarani in Belepole, Shibpur, Howrah. Designed with modern red-and-black decor and warm lighting, our kitchen brings together Chinese, North Indian, Biryani, Continental, BBQ & Grill, and Bengal Vetki seafood under one roof for dine-in, takeaway, and delivery.'
    }
  };

  var CATEGORIES = [
    'All',
    'Chinese',
    'North Indian',
    'Biryani',
    'Continental',
    'BBQ and Grill',
    'Seafood',
    'Starters',
    'Soups',
    'Rice and Noodles',
    'Main Course',
    'Desserts',
    'Beverages'
  ];

  var IMG = {
    hero: 'assets/images/hero-feast.jpg',
    chinese: 'assets/images/hero-feast.jpg',
    biryani: 'assets/images/biryani-handi.jpg',
    kebab: 'assets/images/kebab-platter.jpg',
    seafood: 'assets/images/kebab-platter.jpg',
    north: 'assets/images/hero-feast.jpg',
    ambience: 'assets/images/dining-ambience.svg',
    dessert: 'assets/images/biryani-handi.jpg'
  };

  function slugify(str) {
    return String(str)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function item(id, name, price, category, tags, diet, img, opts) {
    opts = opts || {};
    return {
      id: id,
      slug: slugify(name + '-' + id),
      name: name,
      price: price,
      startingFrom: Boolean(opts.startingFrom),
      category: category,
      tags: tags || [category],
      section: opts.section || category,
      diet: diet || 'nonveg',
      portion: opts.portion || '',
      description: opts.description || ('Prepared fresh to order at Vivano Grill in our ' + (opts.section || category) + ' kitchen.'),
      image: img,
      popular: Boolean(opts.popular),
      available: opts.available !== false,
      customizable: Boolean(opts.customizable || opts.variants),
      variants: opts.variants || null
    };
  }

  /* Complete menu built faithfully from the supplied Vivano Grill menu */
  var DEFAULT_MENU = [
    // --- SUPPLIED HIGHLIGHTS & SIGNATURES ---
    item('vg-001', 'Vivano Assorted Kebab Platter', 750, 'BBQ and Grill', ['BBQ and Grill', 'Starters', 'Seafood', 'North Indian'], 'nonveg', IMG.kebab, {
      startingFrom: true,
      popular: true,
      portion: '3 pcs Hariyali, 3 pcs Reshmi, 3 pcs Prawn, 3 pcs Paneer with American Corn, 3 pcs Fish Tikka',
      description: 'Our signature 15-piece multi-cuisine kebab platter featuring Hariyali, Reshmi, Prawn, Paneer with American Corn, and Fish Tikka.',
      customizable: true
    }),
    item('vg-002', 'Fish Fingers (Bengal Vetki)', 290, 'Seafood', ['Seafood', 'Starters', 'Continental'], 'nonveg', IMG.seafood, {
      popular: true,
      portion: 'Bengal Vetki · Dine-in ₹290 (Delivery highlight listed at ₹387)',
      description: 'Golden-crumbed Bengal Vetki fillets fried crisp and served with house dip.',
      customizable: true
    }),
    item('vg-003', 'Chicken Malai Kebab', 350, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab, {
      startingFrom: true,
      popular: true,
      description: 'Creamy charcoal-kissed boneless chicken kebabs marinated with gentle spices.',
      customizable: true
    }),
    item('vg-004', 'Hot Gulab Jamun with Ice Cream', 110, 'Desserts', ['Desserts'], 'veg', IMG.dessert, {
      popular: true,
      portion: '1 pc',
      description: 'Warm syrup-soaked gulab jamun paired with chilled ice cream.'
    }),
    item('vg-005', 'Pan Fried Chicken', 325, 'Starters', ['Starters', 'Chinese'], 'nonveg', IMG.chinese, {
      startingFrom: true,
      popular: true,
      description: 'Savory pan-seared chicken tossed in rich Indo-Chinese aromatics.',
      customizable: true
    }),
    item('vg-006', 'Crispy Chicken', 290, 'Starters', ['Starters', 'Chinese'], 'nonveg', IMG.chinese, {
      startingFrom: true,
      popular: true,
      description: 'Crunchy golden fried chicken tossed with pepper, garlic, and scallions.',
      customizable: true
    }),
    item('vg-007', 'Mixed Fried Rice and Chilli Chicken', 350, 'Chinese', ['Chinese', 'Rice and Noodles'], 'nonveg', IMG.chinese, {
      popular: true,
      portion: 'Combo Meal',
      description: 'House favorite pairing of Mixed Fried Rice served alongside Chilli Chicken.',
      customizable: true
    }),
    item('vg-008', 'Crispy Fried Chicken', 320, 'Continental', ['Continental', 'Starters'], 'nonveg', IMG.kebab, {
      popular: true,
      description: 'Crunchy golden-fried continental starter seasoned with herbs and spices.'
    }),
    item('vg-009', 'Chicken Kerala Kebab', 460, 'BBQ and Grill', ['BBQ and Grill', 'Starters', 'North Indian'], 'nonveg', IMG.kebab, {
      popular: true,
      description: 'Spiced charcoal-grilled chicken kebab with bold southern pepper notes.'
    }),
    item('vg-010', 'Fish Malai Kabab (Bengal Vetki)', 465, 'Seafood', ['Seafood', 'BBQ and Grill', 'Starters'], 'nonveg', IMG.seafood, {
      popular: true,
      portion: 'Bengal Vetki',
      description: 'Delicate Bengal Vetki fillets marinated in velvety malai spices and roasted in the tandoor.'
    }),
    item('vg-011', 'Chicken Bharta', 290, 'North Indian', ['North Indian', 'Main Course'], 'nonveg', IMG.north, {
      popular: true,
      description: 'Shredded tandoori chicken simmered in a rich, creamy, slow-cooked tomato and cashew gravy.'
    }),
    item('vg-012', 'Chicken Lababdar', 340, 'North Indian', ['North Indian', 'Main Course'], 'nonveg', IMG.north, {
      popular: true,
      description: 'Succulent chicken cooked in a spiced, velvety onion-tomato lababdar gravy.'
    }),
    item('vg-013', 'Chicken Sweet Corn Soup', 199, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese, {
      startingFrom: true,
      popular: true,
      description: 'Comforting Chinese-style sweet corn broth with tender shredded chicken.',
      customizable: true
    }),
    item('vg-014', 'Chicken Amritsari with Keema', 450, 'North Indian', ['North Indian', 'Main Course'], 'nonveg', IMG.north, {
      popular: true,
      description: 'Hearty Punjabi-style chicken curry enriched with spiced minced chicken keema.'
    }),
    item('vg-015', 'Green Salad', 80, 'Starters', ['Starters'], 'veg', IMG.north, {
      startingFrom: true,
      popular: true,
      description: 'Freshly sliced cucumber, tomato, onion, carrot, and lime.'
    }),
    item('vg-016', 'Crispy Chilli Babycorn', 245, 'Starters', ['Starters', 'Chinese'], 'veg', IMG.chinese, {
      startingFrom: true,
      popular: true,
      portion: 'Dine-in ₹245 · Delivery highlight listed at ₹318+',
      description: 'Crispy battered baby corn tossed in fiery sweet-and-spicy Indo-Chinese chilli glaze.',
      customizable: true
    }),
    item('vg-017', 'Chicken Hariyali Kebab', 270, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab, {
      startingFrom: true,
      popular: true,
      description: 'Charcoal-grilled chicken marinated in fresh coriander, mint, and green chilli.'
    }),
    item('vg-018', 'Special Chicken Biriyani', 375, 'Biryani', ['Biryani', 'North Indian', 'Rice and Noodles'], 'nonveg', IMG.biryani, {
      popular: true,
      portion: '2 pcs Leg + 1 pc Egg',
      description: 'Fragrant long-grain basmati biryani layered with two tender chicken leg pieces and one boiled egg.'
    }),
    item('vg-019', 'Tandoor Whole Vetki', 350, 'Seafood', ['Seafood', 'BBQ and Grill'], 'nonveg', IMG.seafood, {
      startingFrom: true,
      popular: true,
      portion: 'Whole Vetki · Menu ₹350 (Highlight listed at ₹465)',
      description: 'Whole Bengal Vetki marinated in traditional tandoori spices and roasted over glowing charcoal.'
    }),
    item('vg-020', "Fish 'N' Chips (Bengal Vetki)", 499, 'Continental', ['Continental', 'Seafood'], 'nonveg', IMG.seafood, {
      popular: true,
      portion: 'Bengal Vetki',
      description: 'Classic crisp-battered Bengal Vetki fillet served with golden chips and tartar sauce.'
    }),

    // --- NOODLES ---
    item('vg-021', 'Veg. Hakka Noodles', 180, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'veg', IMG.chinese),
    item('vg-022', 'Egg Hakka Noodles', 220, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'egg', IMG.chinese),
    item('vg-023', 'Chicken Hakka Noodles', 250, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-024', 'Mixed Hakka Noodles', 300, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-025', 'Mixed Schezwan Hakka Noodles', 315, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-026', 'Prawn Hakka Noodles', 295, 'Rice and Noodles', ['Rice and Noodles', 'Chinese', 'Seafood'], 'nonveg', IMG.chinese),
    item('vg-027', 'Veg. Chow Gravy', 250, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'veg', IMG.chinese),
    item('vg-028', 'Egg Chow Gravy', 275, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'egg', IMG.chinese),
    item('vg-029', 'Chicken Chow Gravy', 320, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-030', 'Mixed Chow Gravy', 350, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-031', 'Prawn Chow Gravy', 350, 'Rice and Noodles', ['Rice and Noodles', 'Chinese', 'Seafood'], 'nonveg', IMG.chinese),
    item('vg-032', 'Veg. Singapore Noodles', 210, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'veg', IMG.chinese),
    item('vg-033', 'Chicken Singapore Noodles', 250, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-034', 'Mixed Singapore Noodles', 310, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-035', 'Egg Singapore Noodles', 235, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'egg', IMG.chinese),

    // --- BREADS ---
    item('vg-036', 'Tandoori Roti', 30, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-037', 'Butter Roti', 40, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-038', 'Plain Naan', 50, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-039', 'Butter Naan', 60, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-040', 'Garlic Naan', 80, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-041', 'Cheese Garlic Naan', 120, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-042', 'Tandoori Paratha', 70, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-043', 'Cheese Paratha', 100, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-044', 'Tandoori Keema Paratha (Mutton)', 150, 'North Indian', ['North Indian', 'Main Course'], 'nonveg', IMG.north),
    item('vg-045', 'Tandoori Keema Paratha (Chicken)', 125, 'North Indian', ['North Indian', 'Main Course'], 'nonveg', IMG.north),
    item('vg-046', 'Masala Kulcha', 95, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-047', 'Cheese Kulcha', 125, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-048', 'Onion Kulcha', 70, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),
    item('vg-049', 'Paneer Kulcha', 90, 'North Indian', ['North Indian', 'Main Course'], 'veg', IMG.north),

    // --- BIRYANI & COMBOS ---
    item('vg-050', 'Alu Biriyani', 190, 'Biryani', ['Biryani', 'Rice and Noodles'], 'veg', IMG.biryani),
    item('vg-051', 'Egg Biriyani', 210, 'Biryani', ['Biryani', 'Rice and Noodles'], 'egg', IMG.biryani, { portion: '2 pcs Egg' }),
    item('vg-052', 'Chicken Biriyani', 240, 'Biryani', ['Biryani', 'Rice and Noodles'], 'nonveg', IMG.biryani, { portion: '1 pc Leg' }),
    item('vg-053', 'Mutton Biriyani', 320, 'Biryani', ['Biryani', 'Rice and Noodles'], 'nonveg', IMG.biryani, { portion: '2 pcs Mutton' }),
    item('vg-054', 'Special Mutton Biryani', 475, 'Biryani', ['Biryani', 'Rice and Noodles'], 'nonveg', IMG.biryani, { portion: '3 pcs Mutton, 1 pc Egg' }),
    item('vg-055', 'Chicken Chaap', 150, 'Biryani', ['Biryani', 'North Indian', 'Main Course'], 'nonveg', IMG.north, { portion: '1 pc Leg' }),
    item('vg-056', 'Chicken Biriyani Combo', 375, 'Biryani', ['Biryani'], 'nonveg', IMG.biryani, { portion: '1 pc Leg + Chicken Chaap (1 pc Leg) + Salad + Raita' }),
    item('vg-057', 'Mutton Biriyani Combo', 450, 'Biryani', ['Biryani'], 'nonveg', IMG.biryani, { portion: '2 pcs Mutton + Chicken Chaap (1 pc Leg) + Salad + Raita' }),

    // --- CONTINENTAL & BBQ COMBOS / SALADS ---
    item('vg-058', 'Chicken with Boil Veg', 350, 'Continental', ['Continental', 'Main Course'], 'nonveg', IMG.kebab),
    item('vg-059', 'Fish with Boil Veg (Bengal Vetki)', 375, 'Continental', ['Continental', 'Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-060', 'BBQ Chicken Wings with Parsley Rice', 425, 'BBQ and Grill', ['BBQ and Grill', 'Continental', 'Main Course'], 'nonveg', IMG.kebab, { portion: '6 pcs' }),
    item('vg-061', 'BBQ Fish with Parsley Rice', 450, 'BBQ and Grill', ['BBQ and Grill', 'Seafood', 'Continental'], 'nonveg', IMG.seafood),
    item('vg-062', 'BBQ Prawn with Parsley Rice', 600, 'BBQ and Grill', ['BBQ and Grill', 'Seafood', 'Continental'], 'nonveg', IMG.seafood),
    item('vg-063', 'BBQ Pomfret with Parsley Rice', 475, 'BBQ and Grill', ['BBQ and Grill', 'Seafood', 'Continental'], 'nonveg', IMG.seafood),
    item('vg-064', 'Onion Salad', 100, 'Starters', ['Starters'], 'veg', IMG.north),

    // --- DESSERTS, RAITA & BEVERAGES ---
    item('vg-065', 'Hot Gulab Jamun', 30, 'Desserts', ['Desserts'], 'veg', IMG.dessert, { portion: '1 pc' }),
    item('vg-066', 'Ice Cream (Nalen Gur / Kesar Pista)', 150, 'Desserts', ['Desserts'], 'veg', IMG.dessert, { portion: 'Nalen Gur / Kesar Pista', variants: ['Nalen Gur', 'Kesar Pista'], customizable: true }),
    item('vg-067', 'Ice Cream (Classic Flavours)', 70, 'Desserts', ['Desserts'], 'veg', IMG.dessert, { portion: 'Vanilla / Butter Scotch / Mango / Chocolate', variants: ['Vanilla', 'Butter Scotch', 'Mango', 'Chocolate'], customizable: true }),
    item('vg-068', 'Brownie with Ice Cream and Hot Chocolate Sauce', 150, 'Desserts', ['Desserts'], 'veg', IMG.dessert),
    item('vg-069', 'Mixed Raita', 75, 'North Indian', ['North Indian', 'Desserts'], 'veg', IMG.north),
    item('vg-070', 'Mixed Fruit Raita', 110, 'Desserts', ['Desserts', 'North Indian'], 'veg', IMG.dessert),
    item('vg-071', 'Fruit Salad with Vanilla Ice Cream', 170, 'Desserts', ['Desserts'], 'veg', IMG.dessert),
    item('vg-072', 'Cold Drinks', 50, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-073', 'Packaged Water (Small)', 20, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-074', 'Packaged Water (Large)', 30, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-075', 'Masala Cold Drinks', 75, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-076', 'Fresh Lime Soda', 70, 'Beverages', ['Beverages'], 'veg', IMG.dessert, { variants: ['Sweet', 'Salted', 'Mixed'], customizable: true }),
    item('vg-077', 'Fruit Juices', 80, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-078', 'Virgin Mojito', 150, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-079', 'Sparkling Strawberry', 150, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-080', 'Blue Lagoon', 150, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-081', 'Green Apple Martini (Mocktail)', 150, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-082', 'Orange Burner', 150, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-083', 'Pineapple Stringer', 150, 'Beverages', ['Beverages'], 'veg', IMG.dessert),
    item('vg-084', 'Tutti Frutti', 225, 'Beverages', ['Beverages', 'Desserts'], 'veg', IMG.dessert),
    item('vg-085', 'Blossom Mocktail', 220, 'Beverages', ['Beverages'], 'veg', IMG.dessert),

    // --- PRAWN CHINESE ---
    item('vg-086', 'Chilli Prawn (Gravy / Dry)', 499, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.chinese, { portion: '6 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-087', 'Prawn Manchurian (Gravy / Dry)', 499, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.chinese, { portion: '6 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-088', 'Hot Garlic Prawn', 499, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.chinese, { portion: '6 pcs' }),
    item('vg-089', 'Schezwan Prawn', 499, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.chinese, { portion: '6 pcs' }),
    item('vg-090', 'Garlic Prawn', 499, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.chinese, { portion: '6 pcs' }),

    // --- CHICKEN CHINESE ---
    item('vg-091', 'Chilli Chicken (Dry / Gravy)', 290, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-092', 'Garlic Chicken', 290, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-093', 'Manchurian Chicken (Dry / Gravy)', 290, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-094', 'Hot Garlic Chicken', 290, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-095', 'Schezwan Chicken', 290, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-096', 'Chicken 65', 290, 'Chinese', ['Chinese', 'Starters'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-097', 'Hong Kong Chicken', 290, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-098', 'Honey Glazed Lemon Chicken', 340, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-099', 'Lemon Chicken', 290, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-100', 'Shredded Chicken with Chilli Garlic', 375, 'Chinese', ['Chinese', 'Main Course'], 'nonveg', IMG.chinese, { portion: '8 pcs' }),

    // --- FISH CHINESE ---
    item('vg-101', 'Chilli Fish', 350, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: '6 pcs' }),
    item('vg-102', 'Fish Manchurian (Dry / Gravy)', 350, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: '6 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-103', 'Hot Garlic Fish (Dry / Gravy)', 370, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: '6 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-104', 'Hong Kong Fish', 370, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: '6 pcs' }),
    item('vg-105', 'Garlic Fish', 370, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: '6 pcs' }),
    item('vg-106', 'Schezwan Fish', 370, 'Chinese', ['Chinese', 'Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: '6 pcs' }),

    // --- VEG CHINESE ---
    item('vg-107', 'Chilli Paneer (Dry / Gravy)', 240, 'Chinese', ['Chinese', 'Main Course'], 'veg', IMG.chinese, { portion: '8 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-108', 'Paneer Manchurian (Dry / Gravy)', 265, 'Chinese', ['Chinese', 'Main Course'], 'veg', IMG.chinese, { portion: '8 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-109', 'Chilli Mushroom (Dry / Gravy)', 265, 'Chinese', ['Chinese', 'Main Course'], 'veg', IMG.chinese, { portion: '8 pcs', variants: ['Dry', 'Gravy'], customizable: true }),
    item('vg-110', 'Chilli Mushroom with Baby Corn', 299, 'Chinese', ['Chinese', 'Main Course'], 'veg', IMG.chinese, { portion: '8 pcs' }),
    item('vg-111', 'Veg. Manchurian', 220, 'Chinese', ['Chinese', 'Main Course'], 'veg', IMG.chinese, { portion: '8 pcs' }),

    // --- VIVANO SPECIAL ---
    item('vg-112', 'Crab (Vivano Special)', 250, 'Seafood', ['Seafood', 'Main Course'], 'nonveg', IMG.seafood, { portion: '1 pc' }),
    item('vg-113', 'Vivano Special Rice', 350, 'Rice and Noodles', ['Rice and Noodles', 'BBQ and Grill'], 'nonveg', IMG.biryani),
    item('vg-114', 'Chicken with Green Garlic Sauce', 350, 'BBQ and Grill', ['BBQ and Grill', 'Chinese'], 'nonveg', IMG.kebab, { portion: '8 pcs' }),

    // --- STARTERS (VEG / CHICKEN / FISH / PRAWN) ---
    item('vg-115', 'Crispy Chilli Mushroom', 250, 'Starters', ['Starters', 'Chinese'], 'veg', IMG.chinese),
    item('vg-116', 'Crispy Chilli Potato', 175, 'Starters', ['Starters', 'Chinese'], 'veg', IMG.chinese),
    item('vg-117', 'French Fries', 160, 'Starters', ['Starters', 'Continental'], 'veg', IMG.seafood),
    item('vg-118', 'Paneer Finger', 255, 'Starters', ['Starters', 'Continental'], 'veg', IMG.kebab),
    item('vg-119', 'Chicken Lollipop', 310, 'Starters', ['Starters', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-120', 'Special Chicken Lollipop', 350, 'Starters', ['Starters', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-121', 'Drum of Heaven', 365, 'Starters', ['Starters', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-122', 'Pepper Chicken', 350, 'Starters', ['Starters', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-123', 'Tai Pai Chicken', 375, 'Starters', ['Starters', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-124', 'Pan Fried Chilli Fish (Bengal Vetki)', 440, 'Starters', ['Starters', 'Seafood', 'Chinese'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-125', 'Pepper Fish (Bengal Vetki)', 430, 'Starters', ['Starters', 'Seafood', 'Chinese'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-126', 'Fish Fry Diamond Shaped (Bengal Vetki)', 190, 'Starters', ['Starters', 'Seafood'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-127', 'Pan Fried Pomfret', 350, 'Starters', ['Starters', 'Seafood'], 'nonveg', IMG.seafood),
    item('vg-128', 'Golden Fried Prawns', 499, 'Starters', ['Starters', 'Seafood'], 'nonveg', IMG.seafood),
    item('vg-129', 'Pan Fried Prawns', 499, 'Starters', ['Starters', 'Seafood', 'Chinese'], 'nonveg', IMG.seafood),
    item('vg-130', 'Prawn Salt & Pepper Style', 499, 'Starters', ['Starters', 'Seafood', 'Chinese'], 'nonveg', IMG.seafood),
    item('vg-131', 'Chilli Shrimp Dry', 330, 'Starters', ['Starters', 'Seafood', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-132', 'Butter Garlic Prawns', 550, 'Starters', ['Starters', 'Seafood', 'Continental'], 'nonveg', IMG.seafood),

    // --- CONTINENTAL STARTERS ---
    item('vg-133', 'BBQ Chicken Wings', 330, 'Continental', ['Continental', 'BBQ and Grill', 'Starters'], 'nonveg', IMG.kebab),
    item('vg-134', 'BBQ Prawn', 550, 'Continental', ['Continental', 'BBQ and Grill', 'Seafood'], 'nonveg', IMG.seafood),
    item('vg-135', 'Brown Fried Prawns', 499, 'Continental', ['Continental', 'Seafood', 'Starters'], 'nonveg', IMG.seafood),
    item('vg-136', 'BBQ Pomfret', 365, 'Continental', ['Continental', 'BBQ and Grill', 'Seafood'], 'nonveg', IMG.seafood),
    item('vg-137', 'Grill Fish (Bengal Vetki)', 499, 'Continental', ['Continental', 'Seafood', 'BBQ and Grill'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-138', 'BBQ Fish (Bengal Vetki)', 410, 'Continental', ['Continental', 'Seafood', 'BBQ and Grill'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-139', 'Fish Muniar (Bengal Vetki)', 499, 'Continental', ['Continental', 'Seafood'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-140', 'Baked Fish (Bengal Vetki)', 499, 'Continental', ['Continental', 'Seafood'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-141', 'Chicken Stroganoff', 380, 'Continental', ['Continental', 'Main Course'], 'nonveg', IMG.north),

    // --- SOUPS (VEG & NON-VEG) ---
    item('vg-142', 'Veg. Clear Soup', 140, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-143', 'Veg. Sweet Corn Soup', 165, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-144', 'Veg. Mushroom Soup', 165, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-145', 'Veg. Hot & Sour Soup', 165, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-146', 'Veg. Lemon Coriander Soup', 165, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-147', 'Veg. Manchow Soup', 165, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-148', 'Veg. Noodles Soup', 165, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-149', 'Veg. Mix Soup', 240, 'Soups', ['Soups', 'Chinese'], 'veg', IMG.chinese),
    item('vg-150', 'Chicken Manchow Soup', 199, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-151', 'Chicken Clear Soup', 165, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-152', 'Chicken Mushroom Soup', 199, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-153', 'Chicken Hot & Sour Soup', 199, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-154', 'Chicken Lemon Coriander Soup', 199, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-155', 'Chicken Noodle Soup', 199, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-156', 'Non-Veg. Mixed Soup', 199, 'Soups', ['Soups', 'Chinese'], 'nonveg', IMG.chinese),

    // --- TANDOORI & KEBABS ---
    item('vg-157', 'Paneer Tikka Kabab', 220, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'veg', IMG.kebab),
    item('vg-158', 'Veg. Seekh Kabab', 220, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'veg', IMG.kebab),
    item('vg-159', 'Fish Tikka Kabab (Bengal Vetki)', 440, 'BBQ and Grill', ['BBQ and Grill', 'Seafood', 'Starters'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-160', 'Fish Hariyali Kabab (Bengal Vetki)', 440, 'BBQ and Grill', ['BBQ and Grill', 'Seafood', 'Starters'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-161', 'Tandoori Pomfret', 350, 'BBQ and Grill', ['BBQ and Grill', 'Seafood'], 'nonveg', IMG.seafood),
    item('vg-162', 'Fish Ajwani Kabab (Bengal Vetki)', 440, 'BBQ and Grill', ['BBQ and Grill', 'Seafood', 'Starters'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-163', 'Tandoori Prawn', 499, 'BBQ and Grill', ['BBQ and Grill', 'Seafood'], 'nonveg', IMG.seafood),
    item('vg-164', 'Tandoori Chicken (Full)', 440, 'BBQ and Grill', ['BBQ and Grill', 'North Indian'], 'nonveg', IMG.kebab, { portion: 'Full' }),
    item('vg-165', 'Tandoori Chicken (Half)', 250, 'BBQ and Grill', ['BBQ and Grill', 'North Indian'], 'nonveg', IMG.kebab, { portion: 'Half' }),
    item('vg-166', 'Tandoori Hariyali Chicken (Full)', 465, 'BBQ and Grill', ['BBQ and Grill', 'North Indian'], 'nonveg', IMG.kebab, { portion: 'Full' }),
    item('vg-167', 'Tandoori Hariyali Chicken (Half)', 265, 'BBQ and Grill', ['BBQ and Grill', 'North Indian'], 'nonveg', IMG.kebab, { portion: 'Half' }),
    item('vg-168', 'Chicken Tikka Kebab', 255, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab),
    item('vg-169', 'Chicken Reshmi Kebab', 270, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab),
    item('vg-170', 'Chicken Pahari Kebab', 330, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab),
    item('vg-171', 'Chicken Nurani Seekh Kebab', 250, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab),
    item('vg-172', 'Chicken Adraki Kebab', 330, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab),
    item('vg-173', 'Chicken Lasooni Kebab', 330, 'BBQ and Grill', ['BBQ and Grill', 'North Indian', 'Starters'], 'nonveg', IMG.kebab),

    // --- INDIAN RICE ---
    item('vg-174', 'Navaratna Pulao', 350, 'Rice and Noodles', ['Rice and Noodles', 'North Indian'], 'veg', IMG.biryani),
    item('vg-175', 'Vegetable Pulao', 230, 'Rice and Noodles', ['Rice and Noodles', 'North Indian'], 'veg', IMG.biryani),
    item('vg-176', 'Peas Pulao', 250, 'Rice and Noodles', ['Rice and Noodles', 'North Indian'], 'veg', IMG.biryani),
    item('vg-177', 'Jeera Rice', 175, 'Rice and Noodles', ['Rice and Noodles', 'North Indian'], 'veg', IMG.biryani),
    item('vg-178', 'Steamed Rice', 100, 'Rice and Noodles', ['Rice and Noodles', 'North Indian'], 'veg', IMG.biryani),

    // --- INDIAN MAIN COURSE: FISH, PRAWN, MUTTON, CHICKEN, VEG ---
    item('vg-179', 'Fish Masala (Bengal Vetki)', 460, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-180', 'Fish Curry (Bengal Vetki)', 460, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-181', 'Fish Tikka Masala (Bengal Vetki)', 470, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-182', 'Fish Do Piyaza (Bengal Vetki)', 460, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood, { portion: 'Bengal Vetki' }),
    item('vg-183', 'Prawn Masala', 550, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood),
    item('vg-184', 'Prawn Dopiyaza', 550, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood),
    item('vg-185', 'Prawn Malaicurry', 550, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood),
    item('vg-186', 'Kadai Prawn', 550, 'Main Course', ['Main Course', 'Seafood', 'North Indian'], 'nonveg', IMG.seafood),

    item('vg-187', 'Mutton Dopiyaza', 420, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-188', 'Mutton Masala', 385, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-189', 'Mutton Kasha', 385, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-190', 'Mutton Curry', 385, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-191', 'Mutton Rogan Josh', 410, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-192', 'Kadai Mutton', 425, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-193', 'Handi Mutton', 440, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-194', 'Mutton Korma', 430, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-195', 'Rara Mutton with Keema', 520, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-196', 'Matka Mutton', 490, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),

    item('vg-197', 'Chicken Kossa', 290, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-198', 'Chicken Curry', 290, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-199', 'Chicken Hyderabadi', 340, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-200', 'Chicken Afghani Masala (Sweet White Gravy)', 350, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-201', 'Murg Musallam (Whole Chicken)', 700, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north, { portion: 'Whole Chicken' }),
    item('vg-202', 'Chicken Tikka Masala', 310, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-203', 'Chicken Dopiyaza', 320, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-204', 'Dhania Chicken', 290, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-205', 'Chicken Masala', 290, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-206', 'Chicken Kadai', 340, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-207', 'Chicken Reshmi Makhanwala', 370, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),
    item('vg-208', 'Butter Chicken (Shredded)', 360, 'Main Course', ['Main Course', 'North Indian'], 'nonveg', IMG.north),

    item('vg-209', 'Alu Jeera', 150, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-210', 'Green Peas Masala', 210, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-211', 'Mushroom Masala', 275, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-212', 'Baby Corn Masala', 275, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-213', 'Baby Corn with Mushroom Masala', 295, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-214', 'Mix Vegetables', 245, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-215', 'Matar Paneer', 250, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-216', 'Paneer Tikka Masala', 260, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-217', 'Paneer Dopiyaza', 270, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-218', 'Paneer Butter Masala', 260, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-219', 'Shahi Paneer', 260, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-220', 'Kadai Paneer', 270, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-221', 'Palak Paneer (Seasonal)', 240, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-222', 'Dal Fry', 180, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-223', 'Veg. Kolhapuri', 250, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-224', 'Malai Kofta', 290, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),
    item('vg-225', 'Veg. Korma', 280, 'Main Course', ['Main Course', 'North Indian'], 'veg', IMG.north),

    // --- CHINESE RICE ---
    item('vg-226', 'Egg Fried Rice', 230, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'egg', IMG.chinese),
    item('vg-227', 'Chicken Fried Rice', 260, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-228', 'Mixed Fried Rice', 310, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-229', 'Mixed Schezwan Fried Rice', 320, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-230', 'Prawn Fried Rice', 300, 'Rice and Noodles', ['Rice and Noodles', 'Chinese', 'Seafood'], 'nonveg', IMG.chinese),
    item('vg-231', 'Triple Rice (Veg.)', 275, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'veg', IMG.chinese),
    item('vg-232', 'Triple Rice (Mixed)', 399, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-233', 'Singapore Rice', 325, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'nonveg', IMG.chinese),
    item('vg-234', 'Veg. Fried Rice', 220, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'veg', IMG.chinese),
    item('vg-235', 'Veg. Schezwan Fried Rice', 225, 'Rice and Noodles', ['Rice and Noodles', 'Chinese'], 'veg', IMG.chinese),

    // --- CHOPSUEY ---
    item('vg-236', 'Veg. Chinese Chopsuey', 275, 'Chinese', ['Chinese', 'Rice and Noodles'], 'veg', IMG.chinese),
    item('vg-237', 'Veg. American Chopsuey', 275, 'Chinese', ['Chinese', 'Rice and Noodles'], 'veg', IMG.chinese),
    item('vg-238', 'Chicken American Chopsuey', 350, 'Chinese', ['Chinese', 'Rice and Noodles'], 'nonveg', IMG.chinese),
    item('vg-239', 'Chicken Chinese Chopsuey', 350, 'Chinese', ['Chinese', 'Rice and Noodles'], 'nonveg', IMG.chinese),
    item('vg-240', 'Mix Chopsuey', 375, 'Chinese', ['Chinese', 'Rice and Noodles'], 'nonveg', IMG.chinese)
  ];

  var DEFAULT_GALLERY = [
    {
      id: 'gal-1',
      category: 'Dining Ambience',
      title: 'Red & Black Modern Dining Space (Illustrative)',
      caption: 'Illustrative visual of modern red-and-black multi-cuisine dining decor. Replace with actual Shibpur interior photos in Admin.',
      image: IMG.ambience
    },
    {
      id: 'gal-2',
      category: 'Food Photography',
      title: 'Vivano Multi-Cuisine Feast (Illustrative)',
      caption: 'Illustrative spread showcasing kebabs, biryani, Indo-Chinese dishes, and naan.',
      image: IMG.hero
    },
    {
      id: 'gal-3',
      category: 'Chinese Dishes',
      title: 'Indo-Chinese Chilli Chicken & Hakka Noodles (Illustrative)',
      caption: 'Illustrative dish visual — replaceable in Admin Dashboard.',
      image: IMG.chinese
    },
    {
      id: 'gal-4',
      category: 'Kebabs & Grill',
      title: 'Assorted Charcoal Kebab Platter (Illustrative)',
      caption: 'Illustrative tandoori and BBQ kebab platter visual.',
      image: IMG.kebab
    },
    {
      id: 'gal-5',
      category: 'Biryani',
      title: 'Royal Saffron Biryani Handi (Illustrative)',
      caption: 'Illustrative chicken & mutton biryani presentation.',
      image: IMG.biryani
    },
    {
      id: 'gal-6',
      category: 'Seafood',
      title: 'Bengal Vetki Fish Fingers & Grill (Illustrative)',
      caption: 'Illustrative Bengal Vetki seafood dish visual.',
      image: IMG.seafood
    },
    {
      id: 'gal-7',
      category: 'North Indian',
      title: 'North Indian Curries & Garlic Naan (Illustrative)',
      caption: 'Illustrative curry & tandoori bread visual.',
      image: IMG.north
    },
    {
      id: 'gal-8',
      category: 'Desserts',
      title: 'Hot Gulab Jamun with Ice Cream & Mocktails (Illustrative)',
      caption: 'Illustrative dessert and mocktail pairing.',
      image: IMG.dessert
    }
  ];

  global.VivanoData = {
    DEFAULT_CONFIG: DEFAULT_CONFIG,
    CATEGORIES: CATEGORIES,
    DEFAULT_MENU: DEFAULT_MENU,
    DEFAULT_GALLERY: DEFAULT_GALLERY,
    IMAGES: IMG
  };
})(window);
