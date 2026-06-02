import { MenuItem, Deal, Testimonial, JollibeeStore } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "chickenjoy-1pc",
    name: "1-pc. Chickenjoy with Rice & Drink",
    description: "The world-famous crispy, juicy, tender chicken, hand-breaded and fried to golden perfection. Served with signature gravy, steamed rice, and drink.",
    price: 110,
    category: "chicken",
    rating: 4.9,
    emoji: "🍗",
    tag: "Most Loved"
  },
  {
    id: "jolly-spaghetti",
    name: "Classic Jolly Spaghetti",
    description: "The ultimate Filipino-style sweet spaghetti, loaded with juicy hotdog slices, sweet ham, savory ground meat, and topped with generous shredded cheese.",
    price: 65,
    category: "spaghetti",
    rating: 4.8,
    emoji: "🍝",
    tag: "Legendary"
  },
  {
    id: "yumburger-cheese",
    name: "Cheesy Yumburger",
    description: "Our signature 100% pure beef patty cooked to juicy perfection, topped with a slice of creamy cheddar cheese and Jollibee's special burger dressing.",
    price: 79,
    category: "burgers",
    rating: 4.7,
    emoji: "🍔",
    tag: "Fan Favorite"
  },
  {
    id: "peach-mango-pie",
    name: "Peach Mango Pie (3-pc Saver Pack)",
    description: "Sweet, ripe Philippine mangoes and yellow peaches encased in a golden, sweet, incredibly crispy fried crust. Served warm and flaky.",
    price: 145,
    category: "dessert",
    rating: 4.95,
    emoji: "🥧",
    tag: "Bestseller Dessert"
  },
  {
    id: "jolly-fries-large",
    name: "Jolly Crispy Fries (Large)",
    description: "Premium quality potatoes, cut thin, fried golden and crispy, then sprinkled with just the right amount of sea salt.",
    price: 85,
    category: "sides",
    rating: 4.6,
    emoji: "🍟",
    tag: "Crispy Goodness"
  },
  {
    id: "bff-bundle",
    name: "BFF Burger, Fries & Float Combo",
    description: "The ultimate sharing meal! Includes 2 Cheesy Yumburgers, a companion basket of Jolly Crispy Fries, and 2 ice-cold chocolate Coke Floats.",
    price: 249,
    category: "meals",
    rating: 4.85,
    emoji: "🥤",
    tag: "Perfect Sharing"
  },
  {
    id: "chickenjoy-6pc-bucket",
    name: "6-pc. Chickenjoy Bucket",
    description: "A bucket of our legendary Chickenjoy (crispy and juicy!). Ideal for small groups and family sharing. Gravy included.",
    price: 499,
    category: "chicken",
    rating: 4.9,
    emoji: "🍗",
    tag: "Family Choice"
  },
  {
    id: "spaghetti-family-pan",
    name: "Jolly Spaghetti Family Pan",
    description: "A large sharing pan of our iconic Jolly Spaghetti, rich with sweet sauce and cheesy goodness. Serves 4-5 people.",
    price: 265,
    category: "spaghetti",
    rating: 4.8,
    emoji: "🍝",
    tag: "Party Favorite"
  }
];

export const DEALS: Deal[] = [
  {
    id: "deal-1",
    title: "6-pc Chickenjoy Bucket Feast",
    description: "Get a 6-pc Chickenjoy Bucket, 3 Rice, 3 Drinks, and 1 Jolly Spaghetti Family Pan!",
    price: 499,
    originalPrice: 685,
    emoji: "🍗",
    tag: "Flash Deal"
  },
  {
    id: "deal-2",
    title: "Jolly Spaghetti & Pie Combo",
    description: "Two servings of Jolly Spaghetti plus two crispy, hot Peach Mango Pies for sharing.",
    price: 199,
    originalPrice: 280,
    emoji: "🍝",
    tag: "Saver Coupon"
  },
  {
    id: "deal-3",
    title: "Yumburger Buy 1 Get 1 Special",
    description: "Order one classic Yumburger with dressing and get another absolutely FREE!",
    price: 45,
    originalPrice: 90,
    emoji: "🍔",
    tag: "2-for-1 Special"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Marc Angelo",
    location: "Quezon City, Manila",
    stars: 5,
    quote: "Jollibee is literally the flavor of my childhood. No matter where I go, taking that first bite of a crispy Chickenjoy dipped in warm gravy brings me instantly back home. Bida ang saya indeed!",
    avatarEmoji: "👦"
  },
  {
    id: "test-2",
    name: "Katrina Joy",
    location: "Cebu City",
    stars: 5,
    quote: "The sweet Jolly Spaghetti is unmatched! My kids demand it every single Sunday after mass. It's the absolute star of every family gathering or birthday party we throw.",
    avatarEmoji: "👧"
  },
  {
    id: "test-3",
    name: "Tito Roberto",
    location: "Daly City, California",
    stars: 5,
    quote: "Living overseas made me miss home so much, but when Jollibee opened near us, it was a dream come true. The taste is exactly the same as back in Manila. Absolute perfection!",
    avatarEmoji: "👨"
  }
];

export const STORES: JollibeeStore[] = [
  {
    id: "store-moa",
    name: "SM Mall of Asia (MOA)",
    address: "Ground Floor, Entertainment Mall, SM Mall of Asia, Pasay City, Metro Manila",
    distance: "1.2 km away",
    phone: "+63 (2) 8888-7000",
    hours: "7:00 AM - 11:00 PM",
    type: ["Dine-In", "Delivery", "Wi-Fi"]
  },
  {
    id: "store-erod",
    name: "E. Rodriguez Sr. Ave",
    address: "220 E. Rodriguez Sr. Boulevard, Brgy. Damayang Lagi, Quezon City",
    distance: "3.5 km away",
    phone: "+63 (2) 8990-2500",
    hours: "24 Hours",
    type: ["24 Hours", "Drive-Thru", "Dine-In", "Delivery"]
  },
  {
    id: "store-bqc",
    name: "Fuente Osmeña",
    address: "Fuente Osmeña Circle, Cebu City, Cebu",
    distance: "5.8 km away",
    phone: "+63 (32) 253-1111",
    hours: "6:00 AM - 12:00 AM",
    type: ["Drive-Thru", "Dine-In", "Delivery"]
  },
  {
    id: "store-baj",
    name: "J.P. Laurel Bajada",
    address: "JP Laurel Avenue, Bajada, Davao City, Davao del Sur",
    distance: "8.1 km away",
    phone: "+63 (82) 221-4500",
    hours: "24 Hours",
    type: ["24 Hours", "Drive-Thru", "Dine-In"]
  },
  {
    id: "store-daly",
    name: "Daly City Plaza USA",
    address: "1555 John Daly Blvd, Daly City, CA 94015, United States",
    distance: "International Expats",
    phone: "+1 (650) 991-2334",
    hours: "8:00 AM - 10:00 PM",
    type: ["Dine-In", "Drive-Thru", "Delivery"]
  },
  {
    id: "store-ts",
    name: "Times Square NYC",
    address: "1500 Broadway, New York, NY 10036, United States",
    distance: "International Expats",
    phone: "+1 (212) 255-7000",
    hours: "9:00 AM - 11:00 PM",
    type: ["Dine-In", "Delivery"]
  }
];
