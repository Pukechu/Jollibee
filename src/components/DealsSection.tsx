import React, { useState, useEffect } from "react";
import { DEALS } from "../data";
import { Deal } from "../types";
import { Sparkles, ShoppingBag, Clock } from "lucide-react";

interface DealsSectionProps {
  onAddDealToCart: (dealName: string, price: number, emoji: string) => void;
}

export default function DealsSection({ onAddDealToCart }: DealsSectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999); // Midnight tonight

      const diff = endOfDay.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        hours: h.toString().padStart(2, "0"),
        minutes: m.toString().padStart(2, "0"),
        seconds: s.toString().padStart(2, "0"),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="deals" className="py-16 bg-jollibee-red text-white relative overflow-hidden">
      {/* Decorative Wavy Divider Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none transform rotate-180">
        <svg
          viewBox="0 0 1200 120"
          className="relative block w-full h-8"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            fill="#FFFDF9"
          />
        </svg>
      </div>

      {/* Decorative starry patterns */}
      <div className="absolute -top-10 -left-10 w-44 h-44 bg-jollibee-yellow/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-14 -right-14 w-60 h-60 bg-jollibee-darkred/30 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 pt-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <span className="bg-jollibee-yellow text-jollibee-red font-display inline-block font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider mb-3 shadow-md">
              Limited Time Deals Only!
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight drop-shadow-md">
              Today's Jolly Deals 🎉
            </h2>
            <p className="text-white/80 text-sm md:text-base mt-2">
              Delicious family value packs and legendary food combos at joyful prices. Don't wait — these offers melt away tonight!
            </p>
          </div>

          {/* Real Live Countdown Timer */}
          <div className="bg-jollibee-darkred/40 backdrop-blur-xs border-2 border-jollibee-yellow rounded-2xl p-4 flex items-center gap-4 shadow-lg shrink-0 w-fit self-start md:self-auto">
            <div className="bg-jollibee-yellow text-jollibee-red p-2.5 rounded-xl flex items-center justify-center animate-pulse">
              <Clock className="w-6 h-6" />
            </div>
            
            <div>
              <p className="text-[10px] font-bold text-jollibee-yellow uppercase tracking-wider">
                DEALS EXPIRE IN:
              </p>
              
              <div className="flex items-center gap-1.5 font-mono text-2xl font-bold tracking-wider text-white mt-0.5">
                <span className="bg-white/10 px-2 py-0.5 rounded-md">{timeLeft.hours}</span>
                <span>:</span>
                <span className="bg-white/10 px-2 py-0.5 rounded-md">{timeLeft.minutes}</span>
                <span>:</span>
                <span className="bg-white/10 px-2 py-0.5 rounded-md animate-none">{timeLeft.seconds}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Promo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DEALS.map((deal) => {
            const discountPercentage = Math.round(
              ((deal.originalPrice - deal.price) / deal.originalPrice) * 100
            );

            return (
              <div
                key={deal.id}
                className="bg-white text-gray-900 rounded-3xl border-4 border-jollibee-yellow p-6 flex flex-col justify-between transition hover:-translate-y-2 hover:shadow-2xl relative shadow-lg group overflow-hidden"
              >
                {/* Discount Badge */}
                <div className="absolute top-0 right-0 bg-jollibee-yellow text-jollibee-red font-display text-xs font-bold px-4 py-2 rounded-bl-2xl shadow-md uppercase tracking-wider">
                  Save {discountPercentage}%
                </div>

                {/* Card Banner Content */}
                <div>
                  <div className="text-4xl mb-4 float-left mr-3 wiggle-anim bg-jollibee-cream p-3 rounded-2xl border-2 border-gray-100 shadow-sm">
                    {deal.emoji}
                  </div>
                  
                  <div className="pt-2">
                    <span className="bg-red-100 text-jollibee-red text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mb-1 inline-block">
                      {deal.tag}
                    </span>
                    <h3 className="text-xl font-display font-bold text-gray-950 mt-1 line-clamp-1">
                      {deal.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 text-xs md:text-sm mt-3 leading-relaxed font-medium">
                    {deal.description}
                  </p>
                </div>

                {/* Price and Action Section */}
                <div className="mt-6 pt-5 border-t border-gray-150">
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-display font-bold text-jollibee-red">
                      ₱{deal.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₱{deal.originalPrice}
                    </span>
                    <span className="text-xs text-green-600 font-bold font-mono">
                      (₱{deal.originalPrice - deal.price} Off!)
                    </span>
                  </div>

                  <button
                    onClick={() => onAddDealToCart(deal.title, deal.price, deal.emoji)}
                    className="w-full bg-jollibee-yellow hover:bg-jollibee-yellow/95 text-jollibee-red font-display font-semibold py-3 px-4 rounded-full transition active:scale-95 shadow-md flex items-center justify-center gap-2 text-sm uppercase tracking-wider hover:shadow-lg cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Claim Deal Now</span>
                  </button>

                  <p className="text-center text-[10px] text-gray-400 mt-2 font-mono uppercase tracking-wider animate-pulse">
                    ⚡ HURRY! Limited to 2 Per Checkout
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decorative Wavy Divider Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 120"
          className="relative block w-full h-8"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-40.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#FFFDF9"
          />
        </svg>
      </div>
    </section>
  );
}
