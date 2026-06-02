import React, { useState, useEffect } from "react";
import { MenuItem, CartItem } from "./types";
import { MENU_ITEMS, TESTIMONIALS, STORES } from "./data";
import ParticleBackground from "./components/ParticleBackground";
import MenuSection from "./components/MenuSection";
import DealsSection from "./components/DealsSection";
import StoreSection from "./components/StoreSection";
import CartDrawer from "./components/CartDrawer";
import {
  ShoppingBag,
  Award,
  Clock,
  Heart,
  Smartphone,
  CheckCircle,
  MapPin,
  Menu,
  X,
  Star,
  ChevronRight,
  Sparkles,
  Utensils,
  Play,
  ArrowUpRight,
  ShieldAlert,
} from "lucide-react";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeToast, setActiveToast] = useState<{ message: string; emoji: string } | null>(null);

  // Custom Toast notification feedback
  const triggerToast = (message: string, emoji: string) => {
    setActiveToast({ message, emoji });
    setTimeout(() => {
      setActiveToast(null);
    }, 3000);
  };

  // Add standard Menu Item to Shopping Bag
  const handleAddMenuItem = (item: MenuItem, size: "Regular" | "Large" | "BFF Size" | "Family Size" = "Regular", customNotes = "") => {
    const compositeId = `${item.id}_${size}`;
    
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((x) => x.id === compositeId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += 1;
        triggerToast(`Added another ${item.name} to your bag!`, "😋");
        return updated;
      } else {
        triggerToast(`${item.name} (${size}) added to your bag!`, "🎉");
        return [
          ...prevCart,
          {
            id: compositeId,
            menuItem: item,
            quantity: 1,
            selectedSize: size,
            customNotes,
          },
        ];
      }
    });
  };

  // Add Special Coupon/Bundle Deal directly to Shopping Bag
  const handleAddDealToCart = (dealName: string, price: number, emoji: string) => {
    const virtualItem: MenuItem = {
      id: `virtual_${dealName.toLowerCase().replace(/\s+/g, "_")}`,
      name: dealName,
      description: "Exclusive promotional bundle deal. Limited time only!",
      price,
      category: "meals",
      rating: 5.0,
      emoji,
    };
    handleAddMenuItem(virtualItem, "Regular", "Promotional Deal Coupon");
  };

  // Cart modifiers
  const handleUpdateQuantity = (compositeId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(compositeId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === compositeId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (compositeId: string) => {
    const targetItem = cart.find((item) => item.id === compositeId);
    if (targetItem) {
      triggerToast(`Removed ${targetItem.menuItem.name} from your bag.`, "🗑️");
    }
    setCart((prev) => prev.filter((item) => item.id !== compositeId));
  };

  const handleUpdateSize = (compositeId: string, newSize: "Regular" | "Large" | "BFF Size" | "Family Size") => {
    // If dynamic size is changed, rebuild the cart entry
    setCart((prev) =>
      prev.map((item) => (item.id === compositeId ? { ...item, selectedSize: newSize } : item))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Intersection Observer for scroll triggers
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("translate-y-0", "opacity-100");
            entry.target.classList.remove("translate-y-12", "opacity-0");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".scroll-trigger").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const totalItemsInCart = cart.reduce((acc, x) => acc + x.quantity, 0);

  return (
    <div className="bg-[#FFFDF9] min-h-screen relative font-sans antialiased text-gray-900 overflow-x-hidden selection:bg-jollibee-yellow selection:text-jollibee-red">
      
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-md border-b-2 border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <a href="#home" className="flex items-center gap-2 group focus:outline-hidden">
            <span className="text-4xl md:text-5xl font-display font-extrabold text-jollibee-red tracking-tight group-hover:scale-102 transition duration-300 select-none">
              Jolli<span className="text-jollibee-yellow">bee</span>🐝
            </span>
          </a>

          {/* Nav Links for Desktop */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-gray-700">
            <a href="#home" className="hover:text-jollibee-red transition relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-jollibee-red hover:after:w-full after:transition-all">
              Home
            </a>
            <a href="#menu" className="hover:text-jollibee-red transition relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-jollibee-red hover:after:w-full after:transition-all">
              Menu
            </a>
            <a href="#deals" className="hover:text-jollibee-red transition relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-jollibee-red hover:after:w-full after:transition-all">
              Deals
            </a>
            <a href="#about" className="hover:text-jollibee-red transition relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-jollibee-red hover:after:w-full after:transition-all">
              About
            </a>
            <a href="#find-store" className="hover:text-jollibee-red transition relative py-2 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-jollibee-red hover:after:w-full after:transition-all">
              Find a Store
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3.5">
            
            {/* Shopper Bag Persistent Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-cream hover:bg-gray-100 border border-gray-100 transition hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer group"
              title="View Jolly Bag"
            >
              <ShoppingBag className="w-5.5 h-5.5 text-jollibee-red group-hover:animate-shake" />
              {totalItemsInCart > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-jollibee-yellow text-jollibee-red font-display font-extrabold text-[11px] h-5 w-5 rounded-full flex items-center justify-center border-2 border-white shadow-md animate-none">
                  {totalItemsInCart}
                </span>
              )}
            </button>

            {/* Desktop yellow CTA button */}
            <a
              href="#menu"
              className="hidden sm:inline-flex bg-jollibee-yellow text-jollibee-red font-display font-semibold hover:bg-jollibee-yellow/90 hover:scale-105 active:scale-95 px-6 py-2.5 rounded-full transition shadow-md whitespace-nowrap text-xs md:text-sm uppercase tracking-wider"
            >
              Order Now
            </a>

            {/* Hamburger button for small viewports */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-jollibee-red hover:bg-gray-100 rounded-lg transition overflow-hidden cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-150 py-4 px-6 space-y-3.5 shadow-lg animate-fadeIn text-sm uppercase tracking-wider font-bold">
            <a
              href="#home"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-gray-700 hover:text-jollibee-red"
            >
              🏠 Home
            </a>
            <a
              href="#menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-gray-700 hover:text-jollibee-red"
            >
              🍗 Fan Favorites Menu
            </a>
            <a
              href="#deals"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-gray-700 hover:text-jollibee-red"
            >
              🎉 Today's Jolly Deals
            </a>
            <a
              href="#about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-gray-700 hover:text-jollibee-red"
            >
              🐝 Why Jollibee
            </a>
            <a
              href="#find-store"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-gray-700 hover:text-jollibee-red"
            >
              🗺️ Find a Store
            </a>
            
            <a
              href="#menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center block bg-jollibee-yellow text-jollibee-red font-display py-3 rounded-full shadow-md text-xs"
            >
              ⚡ Order Now
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[calc(100vh-80px)] xl:min-h-0 xl:py-24 bg-gradient-to-b from-[#FFA7A7]/20 via-[#FFDFDF]/10 to-[#FFFDF9] flex items-center overflow-hidden">
        
        {/* Particle Background */}
        <ParticleBackground />

        {/* Decorative corner elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-jollibee-yellow/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-12 left-1/4 w-40 h-40 bg-jollibee-red/10 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            
            {/* Visual Text Left Column */}
            <div className="w-full lg:w-3/5 text-center lg:text-left space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 bg-jollibee-red/10 border border-jollibee-red/10 text-jollibee-red px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse">
                <Sparkles className="w-4 h-4 text-jollibee-yellow fill-jollibee-yellow" />
                <span>The Philippines' Best-Loved Fast Food Inc.</span>
              </div>

              <h1 className="text-5xl md:text-6xl xl:text-7xl font-display font-extrabold text-gray-950 leading-tight drop-shadow-xs">
                Langhap-Sarap. <br />
                <span className="text-jollibee-red relative">
                  Every Single Day.
                  {/* Underline swoosh banner */}
                  <span className="absolute left-0 right-0 -bottom-1 h-2 bg-jollibee-yellow rounded-full -rotate-1" />
                </span>
              </h1>

              <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Experience the golden, crispy skin and incredibly succulent meat of our world-famous Chickenjoy, sweet signature spaghetti, and warm crispy Peach Mango Pie. Happiness is served!
              </p>

              {/* Red & Yellow Outlined CTA buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#menu"
                  className="w-full sm:w-auto bg-jollibee-red hover:bg-jollibee-darkred hover:scale-105 active:scale-95 text-white font-display font-bold px-8 py-4 rounded-full transition shadow-lg flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
                >
                  <span>View Our Menu</span>
                  <Utensils className="w-4 h-4" />
                </a>

                <a
                  href="#find-store"
                  className="w-full sm:w-auto bg-white hover:bg-gray-50 border-2 border-jollibee-yellow text-jollibee-red font-display font-bold px-8 py-4 rounded-full transition shadow-md hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Find Nearest Store</span>
                </a>
              </div>

              {/* Tiny customer trusted badge */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-xs text-gray-500 font-semibold font-mono">
                <div className="flex -space-x-2">
                  <span className="w-7 h-7 rounded-full bg-red-100 border border-white flex items-center justify-center text-xs shadow-xs">👦</span>
                  <span className="w-7 h-7 rounded-full bg-yellow-100 border border-white flex items-center justify-center text-xs shadow-xs">👩</span>
                  <span className="w-7 h-7 rounded-full bg-blue-100 border border-white flex items-center justify-center text-xs shadow-xs">👨</span>
                </div>
                <span>Over 10M+ Happy Families Served Worldwide! ⭐⭐⭐⭐⭐</span>
              </div>
            </div>

            {/* Visual Column Right - Floating Emojis & Graphic Collage */}
            <div className="w-full lg:w-2/5 flex items-center justify-center relative md:py-8 select-none">
              <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FFDFDF]/50 absolute scale-95 blur-2xl" />
              
              {/* Central Giant Graphic Bucket Frame */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-jollibee-red to-jollibee-darkred rounded-full border-4 border-jollibee-yellow shadow-2xl flex flex-col items-center justify-center text-center p-8 group float-anim">
                
                {/* Glowing star vector accents */}
                <span className="absolute top-6 left-6 text-2xl animate-spin" style={{ animationDuration: "14s" }}>⭐</span>
                <span className="absolute bottom-8 right-6 text-2xl animate-bounce" style={{ animationDuration: "5s" }}>✨</span>

                <span className="text-8xl md:text-9xl mb-2 hover:scale-110 transition duration-300 transform relative block filter drop-shadow-lg">
                  🍗
                </span>
                
                <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl uppercase tracking-wider drop-shadow-sm leading-tight">
                  Crispy Chickenjoy!
                </h3>
                
                <p className="text-jollibee-yellow font-display font-bold text-xs uppercase tracking-widest mt-1">
                  World's Best Crispy Juicy
                </p>
              </div>

              {/* Floating Orbiting Food emoji illustration nodes */}
              {/* Item 1: Jolly Spaghetti */}
              <div className="absolute -top-4 right-10 sm:right-16 bg-white border-2 border-gray-100 p-4 rounded-2xl shadow-xl float-slow-anim hover:rotate-12 transition">
                <span className="text-4xl sm:text-5xl block">🍝</span>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-red-100 text-jollibee-red px-1.5 py-0.5 rounded-sm block mt-1">Sweet!</span>
              </div>

              {/* Item 2: Cheesy Yumburger */}
              <div className="absolute bottom-4 -left-2 sm:left-4 bg-white border-2 border-gray-100 p-4 rounded-2xl shadow-xl float-medium-anim hover:scale-105 transition">
                <span className="text-4xl sm:text-5xl block">🍔</span>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-yellow-100 text-jollibee-red px-1.5 py-0.5 rounded-sm block mt-1">Juicy</span>
              </div>

              {/* Item 3: Crispy Pies */}
              <div className="absolute -bottom-2 right-4 sm:right-12 bg-white border-2 border-gray-100 p-3.5 rounded-2xl shadow-lg float-anim hover:-translate-y-1 transition">
                <span className="text-3xl sm:text-4xl block">🥧</span>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-orange-100 text-amber-800 px-1.5 py-0.5 rounded-sm block mt-0.5">Peach Mango</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Wavy Divider */}
      <div className="w-full overflow-hidden leading-none relative bg-[#FFFDF9]">
        <svg
          viewBox="0 0 1200 120"
          className="relative block w-full h-12 text-[#FFFDF9]"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-40.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#FFFDF9"
          />
        </svg>
      </div>

      {/* Featured Menu Highlights */}
      <MenuSection onAddMenuItem={handleAddMenuItem} />

      {/* Deals & Promotions Section */}
      <DealsSection onAddDealToCart={handleAddDealToCart} />

      {/* Why Jollibee (Core Values) Section */}
      <section id="about" className="py-24 bg-[#FFFDF9] relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 px-4">
            <span className="text-xs font-bold text-jollibee-red uppercase tracking-widest bg-red-100 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Family-Sized Joy
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-950 leading-tight">
              Bida ang Saya! Why We Joy
            </h2>
            <div className="w-16 h-1 bg-jollibee-yellow mx-auto mt-4 rounded-full" />
            <p className="text-gray-500 text-sm md:text-base mt-4 font-semibold">
              For over half a century, cooking authentic Filipino meals packed with premium fresh meat, juicy crispy coatings, and lots of heartfelt companion warmth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-xs hover:border-jollibee-red hover:shadow-xl hover:-translate-y-2.5 transition duration-300 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-red-100 text-jollibee-red rounded-2xl flex items-center justify-center font-bold text-2xl shadow-sm mb-5">
                🍗
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Made Fresh Daily</h3>
              <p className="text-gray-500 text-xs md:text-sm mt-2.5 font-medium leading-relaxed">
                Hand-breaded premium chicken marinated in secret rich spices fried to order. Fresh always wins!
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-xs hover:border-jollibee-yellow h-full hover:shadow-xl hover:-translate-y-2.5 transition duration-300 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-yellow-100 text-jollibee-yellow rounded-2xl flex items-center justify-center font-bold text-2xl shadow-sm mb-5">
                👨‍👩‍👧‍👦
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Family Happiness</h3>
              <p className="text-gray-500 text-xs md:text-sm mt-2.5 font-medium leading-relaxed">
                Sharing bucket feasts, large sweet pans of spaghetti, and desserts, creating unforgettable milestones.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-xs hover:border-jollibee-red hover:shadow-xl hover:-translate-y-2.5 transition duration-300 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-red-100 text-jollibee-red rounded-2xl flex items-center justify-center font-bold text-2xl shadow-sm mb-5">
                🏆
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">50+ Years of Joy</h3>
              <p className="text-gray-500 text-xs md:text-sm mt-2.5 font-medium leading-relaxed">
                Starting as a humble parlor in Quezon City, sharing original mouthwatering joy across continents!
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-xs hover:border-jollibee-yellow hover:shadow-xl hover:-translate-y-2.5 transition duration-300 text-center flex flex-col items-center">
              <div className="w-14 h-14 bg-yellow-100 text-jollibee-red rounded-2xl flex items-center justify-center font-bold text-2xl shadow-sm mb-5">
                🗺️
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">1,500+ Outlets</h3>
              <p className="text-gray-500 text-xs md:text-sm mt-2.5 font-medium leading-relaxed">
                A massive global network of outlets in Asia, America, Europe, and UAE serving absolute Jollibee joy!
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials / Social Proof Section */}
      <section className="py-20 bg-gradient-to-b from-[#FFFDF9] to-[#EAEAEA] relative overflow-hidden">
        
        {/* Star backgrounds in white */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-jollibee-red font-display text-xs font-bold uppercase tracking-widest bg-jollibee-red/10 px-3 py-1 rounded-full inline-block mb-3">
              Beloved Worldwide
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-950">
              What Jolly Fans Say
            </h2>
            <div className="w-12 h-1 bg-jollibee-red mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-yellow-50/70 border-2 border-jollibee-yellow/30 rounded-3xl p-6 flex flex-col justify-between hover:shadow-lg transition hover:scale-102 group relative"
              >
                {/* Floating quotation decoration */}
                <span className="absolute top-4 right-6 text-5xl text-jollibee-yellow/30 font-serif leading-none select-none pointer-events-none">
                  “
                </span>

                <div>
                  <div className="flex gap-0.5 text-jollibee-yellow mb-4">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-jollibee-yellow" />
                    ))}
                  </div>

                  <p className="text-gray-700 text-xs md:text-sm leading-relaxed italic font-medium">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-jollibee-yellow/20">
                  <div className="w-10 h-10 bg-white border border-gray-150 rounded-full flex items-center justify-center text-xl shadow-xs shrink-0 select-none">
                    {t.avatarEmoji}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-gray-950">{t.name}</h4>
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-wider">{t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Find a Store Section Map Locator */}
      <StoreSection />

      {/* Mobile Sticky Floating Bar (Conversion booster!) */}
      {totalItemsInCart > 0 && (
        <div className="fixed bottom-4 right-4 left-4 z-30 lg:hidden transform animate-fadeIn">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-jollibee-red border-2 border-jollibee-yellow text-white py-3.5 px-6 rounded-full shadow-2xl font-display font-bold text-sm tracking-wide flex items-center justify-between uppercase cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <span className="bg-jollibee-yellow text-jollibee-red text-xs px-2.5 py-1 rounded-full font-sans font-extrabold shadow-sm">
                {totalItemsInCart}
              </span>
              <span>Checkout Jolly Bag</span>
            </div>

            <div className="flex items-center gap-1">
              <span>View Order</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}

      {/* App Download Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="bg-gradient-to-br from-[#FFF5F5] to-jollibee-cream rounded-3xl border-2 border-gray-100 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Promo text left */}
            <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
              <span className="bg-jollibee-yellow text-jollibee-red font-display text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Skip The Waiting Lines
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-950 leading-tight">
                Order Faster. <br />Earn More Joy Points.
              </h2>
              <p className="text-gray-500 text-sm md:text-base max-w-md mx-auto lg:mx-0 font-medium">
                The brand-new Jollibee App is here! Customize orders, collect Joy points on purchases, redeem free vouchers, and trace meals live from fryer to threshold.
              </p>

              {/* Badges iOS & Android */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4.5 pt-4">
                <button
                  onClick={() => alert("Downloading the Jollibee App from the App Store!")}
                  className="bg-gray-900 text-white font-semibold py-3 px-6 rounded-2xl hover:bg-gray-850 active:scale-95 transition flex items-center gap-3 shadow-md text-left cursor-pointer border border-gray-800"
                >
                  <span className="text-2xl select-none">🍎</span>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Download on the</p>
                    <p className="text-sm font-bold font-sans">App Store</p>
                  </div>
                </button>

                <button
                  onClick={() => alert("Downloading the Jollibee App from official Google Play Store!")}
                  className="bg-gray-900 text-white font-semibold py-3 px-6 rounded-2xl hover:bg-gray-850 active:scale-95 transition flex items-center gap-3 shadow-md text-left cursor-pointer border border-gray-800"
                >
                  <span className="text-2xl select-none">🤖</span>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Get it on</p>
                    <p className="text-sm font-bold font-sans">Google Play</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Mobile Device Mockup right */}
            <div className="w-full lg:w-1/2 flex justify-center relative select-none">
              
              {/* Star graphics behind phone */}
              <div className="absolute top-1/4 left-1/4 w-44 h-44 bg-jollibee-yellow/10 rounded-full blur-2xl" />

              {/* Core Phone container */}
              <div className="w-60 h-112 bg-gray-950 rounded-[40px] p-3 shadow-2xl border-4 border-gray-800 relative z-10 flex flex-col group hover:scale-102 transition duration-500">
                {/* Phone Speaker Notch */}
                <div className="absolute top-1 right-1/2 translate-x-1/2 w-20 h-4.5 bg-gray-950 rounded-b-xl z-25 flex items-center justify-center">
                  <div className="w-8 h-1 bg-gray-700 rounded-full" />
                </div>

                {/* Inner Screen Display */}
                <div className="w-full h-full bg-jollibee-cream rounded-[28px] overflow-hidden relative flex flex-col justify-between p-4 border border-gray-900/10 font-sans">
                  
                  {/* Status header inside phone */}
                  <div className="flex justify-between items-center text-[9px] text-gray-500 font-bold font-mono">
                    <span>9:41 AM</span>
                    <span className="text-jollibee-red">🔔 Live Prep</span>
                    <span>🔋 100%</span>
                  </div>

                  {/* App promo card list container */}
                  <div className="flex-1 mt-6 overflow-hidden space-y-3 flex flex-col text-left">
                    <span className="text-[10px] font-bold text-jollibee-red uppercase tracking-wider block">Jollibee App Exclusive</span>
                    
                    <div className="bg-white border rounded-xl p-2.5 shadow-sm text-xs relative overflow-hidden">
                      <div className="absolute top-2 right-2 bg-jollibee-yellow text-jollibee-red text-[8px] font-bold px-1 rounded-sm uppercase font-mono">
                        Freebie
                      </div>
                      <p className="font-bold text-gray-900 leading-tight">Yumburger Welcome</p>
                      <p className="text-[9px] text-gray-400 mt-1 font-semibold">Free Cheesy Yumburger on first loyalty order!</p>
                    </div>

                    <div className="bg-gradient-to-br from-[#FFF5F5] to-jollibee-cream border-2 border-jollibee-red/25 rounded-xl p-3 shadow-sm text-center">
                      <span className="text-3xl block animate-bounce" style={{ animationDuration: "2.5s" }}>🍗</span>
                      <p className="text-xs font-display font-bold text-jollibee-red mt-1">Chickenjoy Delivery Tracker</p>
                      <p className="text-[9px] text-gray-500 font-medium">Breading in Progress (90% Crispy)</p>
                    </div>

                    {/* Fun progress bar */}
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1 overflow-hidden">
                      <div className="bg-jollibee-red h-full w-[80%] rounded-full animate-pulse" />
                    </div>
                  </div>

                  {/* Order button inside phone screen */}
                  <div className="border-t border-gray-150 pt-2.5">
                    <button
                      onClick={() => alert("Simulated: Welcome Coupon Code applied!")}
                      className="w-full bg-jollibee-red hover:bg-jollibee-darkred text-white py-2 rounded-xl text-[10px] font-display font-bold uppercase tracking-wider shadow-sm transition"
                    >
                      Apply Mobile Voucher Code
                    </button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer link index layout */}
      <footer className="bg-gray-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            
            {/* Column 1 - Brand description */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-3xl font-display font-bold text-jollibee-red uppercase tracking-tight">
                Jolli<span className="text-jollibee-yellow">bee</span>🐝
              </h3>
              <p className="text-gray-400 text-xs md:text-sm max-w-sm font-medium leading-relaxed">
                Bringing beloved family warmth and iconic "Langhap-Sarap" goodness (crispy Chickenjoy, sweet Jolly Spaghetti, and warm pies) to communities across the globe.
              </p>
              <div className="font-display font-bold text-md text-jollibee-yellow italic">
                Bida ang saya! Let's share the joy. 💖
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-4 text-xs md:text-sm">
              <h4 className="font-display font-bold text-white text-base">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 font-medium">
                <li><a href="#home" className="hover:text-jollibee-yellow transition">Home</a></li>
                <li><a href="#menu" className="hover:text-jollibee-yellow transition">Our Menu Highlights</a></li>
                <li><a href="#deals" className="hover:text-jollibee-yellow transition">Jolly Deals & Coupons</a></li>
                <li><a href="#find-store" className="hover:text-jollibee-yellow transition">Find a Store</a></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="space-y-4 text-xs md:text-sm">
              <h4 className="font-display font-bold text-white text-base">Fan favorites</h4>
              <ul className="space-y-2 text-gray-400 font-medium">
                <li><a href="#menu" className="hover:text-jollibee-yellow transition">Golden Chickenjoy</a></li>
                <li><a href="#menu" className="hover:text-jollibee-yellow transition">Sweet Jolly Spaghetti</a></li>
                <li><a href="#menu" className="hover:text-jollibee-yellow transition">Crispy Peach Mango Pie</a></li>
                <li><a href="#menu" className="hover:text-jollibee-yellow transition">Cheesy Yumburger</a></li>
              </ul>
            </div>

            {/* Column 4 */}
            <div className="space-y-4 text-xs md:text-sm">
              <h4 className="font-display font-bold text-white text-base">Company</h4>
              <ul className="space-y-2 text-gray-400 font-medium">
                <li><span className="text-gray-400 block pb-1">About JFC Foods</span></li>
                <li><span className="opacity-70 dark:text-gray-400">Careers at Jollibee</span></li>
                <li><span className="text-gray-400 block pb-1">Founders' Story</span></li>
                <li><span className="opacity-70 dark:text-gray-400">Sustainability</span></li>
              </ul>
            </div>
          </div>

          {/* Social media connections */}
          <div className="flex flex-col sm:flex-row items-center justify-between py-6 border-t border-gray-800 gap-4 text-xs font-mono text-gray-400">
            <div>
              <p>© 2026 Jollibee Foods Corporation. All Rights Reserved.</p>
              <p className="text-[10px] text-gray-600 mt-1">Inspired fan experience designed for Google AI Studio.</p>
            </div>

            {/* Social Unicode symbols inline */}
            <div className="flex gap-4">
              <span className="hover:text-jollibee-yellow cursor-pointer text-base">🌐</span>
              <span className="hover:text-jollibee-yellow cursor-pointer text-base">📘</span>
              <span className="hover:text-jollibee-yellow cursor-pointer text-base">📸</span>
              <span className="hover:text-jollibee-yellow cursor-pointer text-base">🎥</span>
            </div>
          </div>

        </div>

        {/* Thick Deep Red bottom banner */}
        <div className="bg-jollibee-darkred h-4.5 w-full" />
      </footer>

      {/* Cart Drawer Component */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onUpdateSize={handleUpdateSize}
        onClearCart={handleClearCart}
      />

      {/* Floating alert/success Toast feedback */}
      {activeToast && (
        <div className="fixed bottom-6 left-6 z-50 bg-gray-900/95 backdrop-blur-md text-white border-l-4 border-jollibee-yellow rounded-xl py-3 px-5 shadow-2xl flex items-center gap-3 animate-slideIn max-w-sm text-xs sm:text-sm font-semibold">
          <span className="text-xl select-none leading-none shrink-0">{activeToast.emoji}</span>
          <span>{activeToast.message}</span>
        </div>
      )}

    </div>
  );
}
