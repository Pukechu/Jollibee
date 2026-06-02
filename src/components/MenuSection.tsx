import React, { useState } from "react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import { Star, ShoppingBag, Plus, Sparkles, Filter } from "lucide-react";

interface MenuSectionProps {
  onAddMenuItem: (item: MenuItem, size: "Regular" | "Large", notes: string) => void;
}

export default function MenuSection({ onAddMenuItem }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const categories = [
    { id: "all", name: "All Favorites", icon: "✨" },
    { id: "chicken", name: "Crispy Chickenjoy", icon: "🍗" },
    { id: "spaghetti", name: "Jolly Spaghetti", icon: "🍝" },
    { id: "burgers", name: "Juicy Burgers", icon: "🍔" },
    { id: "dessert", name: "Sweet Desserts", icon: "🥧" },
  ];

  const filteredItems = activeCategory === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-checkered scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-jollibee-red text-sm font-bold uppercase tracking-widest bg-jollibee-red/10 px-4 py-1.5 rounded-full inline-block mb-3 animate-pulse">
            Bida ang Saya!
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-950">
            Our Fan Favorites
          </h2>
          <div className="w-24 h-1.5 bg-jollibee-yellow mx-auto mt-4 rounded-full" />
          <p className="text-gray-600 text-sm md:text-base mt-4 font-medium">
            Satisfy your cravings with the taste of home, happiness, and absolute Jollibee joy! Handcrafted fresh for you daily.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-start md:justify-center overflow-x-auto pb-4 gap-2.5 max-w-full no-scrollbar mb-10 -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-full font-display text-sm font-bold transition shadow-xs shrink-0 whitespace-nowrap cursor-pointer hover:scale-102 ${
                activeCategory === cat.id
                  ? "bg-jollibee-red text-white border-2 border-jollibee-yellow shadow-lg"
                  : "bg-white text-gray-700 hover:text-jollibee-red border-2 border-gray-100 hover:border-gray-200"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Menu Items Container */}
        {/* Horizontal scroll on mobile, 3-column / 4-column grid on desktop */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-6 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory no-scrollbar scroll-smooth">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="min-w-[280px] md:min-w-0 bg-white rounded-3xl border-2 border-gray-100 p-5 flex flex-col justify-between transition-all duration-300 relative shadow-xs snap-align-center scroll-ml-4 flex-none group hover:border-[#FFC200] hover:shadow-2xl hover:-translate-y-2"
              onMouseEnter={() => setHoveredCardId(item.id)}
              onMouseLeave={() => setHoveredCardId(null)}
            >
              {/* Sticker / Tag overlay */}
              {item.tag && (
                <div className="absolute top-4 left-4 bg-jollibee-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm z-10 animate-pulse">
                  {item.tag}
                </div>
              )}

              {/* Star Rating Badge */}
              <div className="absolute top-4 right-4 bg-yellow-50 text-jollibee-red text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-jollibee-yellow/30 shadow-xs">
                <Star className="w-3.5 h-3.5 fill-jollibee-yellow text-jollibee-yellow" />
                <span>{item.rating}</span>
              </div>

              {/* Emoji/Graphic Hero Visual */}
              <div className="bg-gradient-to-br from-jollibee-cream to-jollibee-yellow/25 rounded-2xl h-44 flex items-center justify-center relative overflow-hidden mb-5 border-2 border-dashed border-gray-100 group-hover:border-jollibee-yellow/40 transition">
                <span className={`text-7xl transition-transform duration-500 scale-100 ${
                  hoveredCardId === item.id ? "scale-120 rotate-12" : ""
                } select-none`}>
                  {item.emoji}
                </span>

                {/* Decorative particles in background */}
                <div className="absolute bottom-2 right-2 flex gap-1 text-[11px] font-mono text-jollibee-red/30 italic font-bold">
                  <span>✨ Joy</span>
                </div>
              </div>

              {/* Title and description */}
              <div>
                <h3 className="text-lg md:text-xl font-display font-bold text-gray-950 leading-tight line-clamp-1 group-hover:text-jollibee-red transition">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-xs md:text-sm mt-2 line-clamp-3 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              {/* Pricing & Add button */}
              <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 block font-mono uppercase tracking-wider">
                    Price
                  </span>
                  <span className="text-2xl font-display font-bold text-jollibee-red">
                    ₱{item.price}
                  </span>
                </div>

                <button
                  onClick={() => onAddMenuItem(item, "Regular", "")}
                  className="bg-jollibee-red hover:bg-jollibee-darkred text-white p-3 rounded-full hover:scale-105 active:scale-95 transition-all shadow-md group-hover:shadow-lg flex items-center justify-center gap-1.5 px-4 cursor-pointer text-xs uppercase tracking-wider font-display font-bold"
                >
                  <Plus className="w-4 h-4 shrink-0 transition-transform group-hover:rotate-90 duration-300" />
                  <span>Add To Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile slide swipe helper indicator */}
        <div className="flex md:hidden items-center justify-center gap-1.5 mt-5 text-gray-400 font-mono text-[10px] uppercase tracking-widest">
          <span>← Swipe for More Fans 🍟 →</span>
        </div>
      </div>
    </section>
  );
}
