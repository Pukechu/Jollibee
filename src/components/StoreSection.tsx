import React, { useState } from "react";
import { STORES } from "../data";
import { JollibeeStore } from "../types";
import { MapPin, Phone, Clock, Search, Coffee, Check, Navigation } from "lucide-react";

export default function StoreSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [selectedStore, setSelectedStore] = useState<JollibeeStore>(STORES[0]);
  const [lastSearched, setLastSearched] = useState(false);

  const filterOptions = ["All", "24 Hours", "Drive-Thru", "Delivery"];

  const filteredStores = STORES.filter((store) => {
    // Tag filter
    if (selectedTag !== "All" && !store.type.includes(selectedTag)) {
      return false;
    }
    // Search query filter
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      store.name.toLowerCase().includes(query) ||
      store.address.toLowerCase().includes(query)
    );
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLastSearched(true);
    if (filteredStores.length > 0) {
      setSelectedStore(filteredStores[0]);
    }
  };

  return (
    <section id="find-store" class="py-16 bg-gradient-to-b from-[#EAEAEA] to-[#FFFDF9] relative">
      <div class="max-w-7xl mx-auto px-4 md:px-6">
        <div class="bg-jollibee-red rounded-3xl overflow-hidden shadow-2xl border-4 border-jollibee-yellow text-white flex flex-col lg:flex-row relative z-10">
          
          {/* Wave SVG accent in background */}
          <div class="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#FFC200_2px,transparent_2px)] [background-size:16px_16px]" />

          {/* Left panel - Search controls and list */}
          <div class="w-full lg:w-1/2 p-8 md:p-12 border-b lg:border-b-0 lg:border-r-4 border-jollibee-yellow/30 bg-jollibee-darkred/30">
            <div class="flex items-center gap-3 mb-4">
              <span class="bg-jollibee-yellow text-jollibee-red inline-flex items-center justify-center font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                Bida Ang Saya
              </span>
              <span class="text-sm font-semibold opacity-90">Dine-in, Drive-thru & Delivery</span>
            </div>

            <h2 class="text-4xl md:text-5xl font-display font-bold leading-tight mb-4 text-white drop-shadow-md">
              There's a Jollibee Near You!
            </h2>
            <p class="text-white/85 text-sm md:text-base mb-8 max-w-lg">
              Savor the crispy, juicy Chickenjoy, sweet Jolly Spaghetti, and warm Peach Mango Pie. Enter your city or location below!
            </p>

            <form onSubmit={handleSearchSubmit} class="relative mb-6">
              <div class="relative flex items-center bg-white rounded-full p-1.5 shadow-lg border-2 border-jollibee-yellow focus-within:ring-4 focus-within:ring-jollibee-yellow/30 transition">
                <Search class="text-gray-400 ml-4 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Enter city (e.g., Manila, Cebu, Daly City, USA)..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setLastSearched(false);
                  }}
                  class="w-full bg-transparent px-3 py-2 text-gray-800 text-sm md:text-base font-medium placeholder-gray-400 focus:outline-hidden"
                />
                <button
                  type="submit"
                  class="bg-jollibee-yellow text-jollibee-red font-display hover:scale-105 active:scale-95 text-xs md:text-sm font-bold px-6 py-3 rounded-full transition shadow-md whitespace-nowrap cursor-pointer uppercase tracking-wider"
                >
                  Find Store
                </button>
              </div>
            </form>

            {/* Filter Tags */}
            <div class="flex flex-wrap gap-2 mb-6">
              {filterOptions.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  class={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition border cursor-pointer ${
                    selectedTag === tag
                      ? "bg-jollibee-yellow text-jollibee-red border-jollibee-yellow shadow-md"
                      : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Store list container */}
            <div class="max-h-[350px] overflow-y-auto space-y-3 pr-2 scrollbar-thin">
              {filteredStores.length === 0 ? (
                <div class="text-center py-8 bg-white/5 rounded-2xl border border-white/10">
                  <p class="text-white/80 font-medium mb-1">No Jolly outlets found</p>
                  <p class="text-xs text-white/60">Try searching "Manila", "Cebu" or "USA".</p>
                </div>
              ) : (
                filteredStores.map((store) => (
                  <button
                    key={store.id}
                    onClick={() => setSelectedStore(store)}
                    type="button"
                    class={`w-full text-left p-4 rounded-2xl transition border flex justify-between items-start cursor-pointer ${
                      selectedStore.id === store.id
                        ? "bg-white text-gray-900 border-jollibee-yellow shadow-lg transform -translate-y-0.5"
                        : "bg-white/10 text-white border-white/15 hover:bg-white/20"
                    }`}
                  >
                    <div>
                      <h4 class={`font-display font-bold text-sm md:text-base ${selectedStore.id === store.id ? "text-jollibee-red" : "text-white"}`}>
                        Jollibee {store.name}
                      </h4>
                      <p class={`text-xs mt-1 font-medium ${selectedStore.id === store.id ? "text-gray-600" : "text-white/70"} line-clamp-1`}>
                        {store.address}
                      </p>
                      
                      {/* Store features */}
                      <div class="flex flex-wrap gap-1 mt-2.5">
                        {store.type.map((t) => (
                          <span
                            key={t}
                            class={`text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider ${
                              selectedStore.id === store.id
                                ? "bg-jollibee-red/10 text-jollibee-red"
                                : "bg-white/20 text-white"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div class="text-right flex flex-col items-end shrink-0 pl-2">
                      <span class={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        selectedStore.id === store.id
                          ? "bg-jollibee-yellow/20 text-jollibee-red"
                          : "bg-jollibee-yellow text-jollibee-red"
                      }`}>
                        {store.distance}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Right panel - Simulated Visual Map and Active Store Details */}
          <div class="w-full lg:w-1/2 bg-white text-gray-800 p-8 md:p-12 flex flex-col justify-between relative">
            {/* Visual stylised fast-food map */}
            <div class="h-44 md:h-52 bg-slate-100 rounded-2xl relative overflow-hidden border-2 border-gray-100 mb-6 group shadow-inner">
              {/* Fake Map Grid lines */}
              <div class="absolute inset-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:24px_24px]" />
              
              {/* Fake Map Greenery elements */}
              <div class="absolute top-4 left-10 w-24 h-8 bg-green-100 rounded-full blur-xs opacity-80" />
              <div class="absolute bottom-6 right-16 w-32 h-12 bg-green-50 rounded-full blur-xs opacity-80" />
              
              {/* Fake Roads */}
              <div class="absolute left-0 right-0 top-1/2 h-10 bg-slate-200/80 -translate-y-1/2 rotate-3 transform" />
              <div class="absolute top-0 bottom-0 left-1/3 w-10 bg-slate-200/80 -translate-x-1/2 -rotate-12 transform" />
              <div class="absolute top-0 bottom-0 right-1/4 w-8 bg-slate-200/80 -translate-x-1/2 rotate-45 transform" />

              {/* Nearest Pins */}
              {filteredStores.map((store, idx) => {
                const isActive = store.id === selectedStore.id;
                // Generate somewhat spread coords
                const horizontalPos = 20 + ((idx * 17) % 65);
                const verticalPos = 25 + ((idx * 13) % 55);

                return (
                  <button
                    key={store.id}
                    onClick={() => setSelectedStore(store)}
                    type="button"
                    class="absolute transition transform hover:scale-125 focus:outline-hidden"
                    style={{ left: `${horizontalPos}%`, top: `${verticalPos}%` }}
                  >
                    <div class="relative flex flex-col items-center">
                      <div class={`flex items-center justify-center p-1.5 rounded-full shadow-md border animate-bounce ${
                        isActive
                          ? "bg-jollibee-red text-white border-jollibee-yellow scale-125 z-20"
                          : "bg-white text-jollibee-red border-jollibee-red z-10"
                      }`} style={{ animationDuration: isActive ? "1s" : "3s" }}>
                        <span class="text-xs font-bold font-display">🐝</span>
                      </div>
                      
                      {/* Store snippet tooltip */}
                      <div class={`absolute bottom-full mb-1.5 bg-gray-900 text-white font-semibold text-[9px] px-2 py-0.5 rounded-sm whitespace-nowrap shadow-md pointer-events-none transition opacity-0 group-hover:opacity-100 ${
                        isActive ? "opacity-100 scale-100" : ""
                      }`}>
                        {store.name}
                      </div>
                    </div>
                  </button>
                );
              })}

              <div class="absolute bottom-2 left-2 bg-gray-900/85 backdrop-blur-xs text-white text-[10px] px-2.5 py-1 rounded-md font-mono flex items-center gap-1.5">
                <Navigation class="w-3 h-3 text-jollibee-yellow animate-pulse" />
                <span>Simulated GPS Active</span>
              </div>
            </div>

            {/* Selected Store Card */}
            <div>
              <div class="flex items-start justify-between mb-4">
                <div>
                  <span class="text-xs font-bold text-jollibee-red uppercase tracking-wider">
                    Selected Outlet
                  </span>
                  <h3 class="text-xl md:text-2xl font-display font-bold text-gray-900">
                    Jollibee {selectedStore.name}
                  </h3>
                </div>

                <a
                  href={`tel:${selectedStore.phone}`}
                  class="bg-green-500 hover:bg-green-600 text-white p-2.5 rounded-full transition hover:scale-105 active:scale-95 shadow-md flex items-center justify-center"
                  title="Call Store"
                >
                  <Phone class="w-4.5 h-4.5" />
                </a>
              </div>

              <div class="space-y-3.5 mb-6 text-sm text-gray-600 font-medium">
                <div class="flex items-start gap-2.5">
                  <MapPin class="w-4.5 h-4.5 text-jollibee-red shrink-0 mt-0.5" />
                  <span>{selectedStore.address}</span>
                </div>
                
                <div class="flex items-center gap-2.5">
                  <Clock class="w-4.5 h-4.5 text-jollibee-yellow shrink-0" />
                  <span>Hours: <strong class="text-gray-900">{selectedStore.hours}</strong></span>
                </div>

                <div class="flex items-center gap-2.5">
                  <Phone class="w-4.5 h-4.5 text-gray-400 shrink-0" />
                  <span>Phone: <strong class="text-gray-900">{selectedStore.phone}</strong></span>
                </div>
              </div>

              {/* Delivery and Booking buttons */}
              <div class="flex flex-col sm:flex-row gap-3 mt-4">
                <a
                  href="#menu"
                  class="flex-1 bg-jollibee-red text-white text-center font-display hover:bg-jollibee-darkred hover:scale-[1.02] active:scale-98 font-bold px-5 py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2"
                >
                  <span>Order Delivery From This Store</span>
                  <Coffee class="w-4.5 h-4.5" />
                </a>
                
                <button
                  type="button"
                  onClick={() => alert(`Directions to Jollibee ${selectedStore.name} copy-routed successfully to clipboard!`)}
                  class="bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-gray-200 font-bold px-5 py-3 rounded-xl transition hover:scale-[1.02] active:scale-98 text-xs md:text-sm flex items-center justify-center gap-1.5 focus:outline-hidden"
                >
                  <span>Get Directions</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
