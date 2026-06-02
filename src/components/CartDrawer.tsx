import React, { useState } from "react";
import { CartItem } from "../types";
import { X, ShoppingBag, Plus, Minus, Trash2, Check, ArrowRight, ClipboardCheck } from "lucide-react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onUpdateSize: (id: string, newSize: "Regular" | "Large" | "BFF Size" | "Family Size") => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onUpdateSize,
  onClearCart,
}: CartDrawerProps) {
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const [deliveryType, setDeliveryType] = useState<"Delivery" | "Pick-Up" | "Dine-In">("Delivery");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  if (!isOpen) return null;

  // Calculate Subtotal dynamically based on item base cost + size modifiers
  const calculateItemPrice = (item: CartItem) => {
    let sizeCharge = 0;
    if (item.selectedSize === "Large") sizeCharge = 25;
    if (item.selectedSize === "BFF Size") sizeCharge = 45;
    if (item.selectedSize === "Family Size") sizeCharge = 95;
    return (item.menuItem.price + sizeCharge) * item.quantity;
  };

  const subtotal = cartItems.reduce((acc, item) => acc + calculateItemPrice(item), 0);
  const deliveryFee = deliveryType === "Delivery" ? (subtotal > 0 ? 49 : 0) : 0;
  const discountAmount = subtotal * appliedDiscount;
  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = coupon.toUpperCase().trim();
    if (code === "BIDA" || code === "JOLLYBEE") {
      setAppliedDiscount(0.15); // 15% off
      setCouponSuccess("Yay! 15% Jolly discount applied successfully! 🎉");
      setCouponError("");
    } else if (code === "FREEBEE") {
      setAppliedDiscount(0.20); // 20% off
      setCouponSuccess("Fantastic! 20% Discount applied! 🐝");
      setCouponError("");
    } else {
      setCouponError("Oops! Invalid coupon. Try using 'BIDA' or 'FREEBEE'!");
      setCouponSuccess("");
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || (deliveryType === "Delivery" && !address.trim())) {
      alert("Please fill in all checkout contact details!");
      return;
    }

    setIsCheckingOut(true);
    // Simulate API delay
    setTimeout(() => {
      const generatedNum = "JB-" + Math.floor(100000 + Math.random() * 900000);
      setOrderNumber(generatedNum);
      setIsCheckingOut(false);
      setOrderPlaced(true);
    }, 1500);
  };

  const handleRestartOrder = () => {
    onClearCart();
    setOrderPlaced(false);
    setAddress("");
    setName("");
    setPhone("");
    setCoupon("");
    setAppliedDiscount(0);
    setCouponSuccess("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF9] shadow-2xl flex flex-col relative border-l-4 border-jollibee-yellow h-full">
          
          {/* Header */}
          <div className="p-6 bg-jollibee-red text-white flex items-center justify-between border-b-4 border-jollibee-yellow">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-6 h-6 text-jollibee-yellow animate-shake" />
              <h2 className="text-xl font-display font-bold uppercase tracking-wider">
                {orderPlaced ? "Order Confirmed!" : "Your Jolly Bag"}
              </h2>
            </div>
            
            <button
              onClick={onClose}
              className="text-white hover:text-jollibee-yellow p-1 rounded-full hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body */}
          {orderPlaced ? (
            <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 border-4 border-green-200">
                <Check className="w-10 h-10 stroke-[3px]" />
              </div>

              <span className="bg-jollibee-yellow text-jollibee-red text-xs font-bold font-display px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                BIDA ANG SAYA!
              </span>
              
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-1">
                Order Received!
              </h3>
              
              <p className="text-gray-500 text-sm mb-6 font-medium">
                Delicious food is currently being prepared fresh right now!
              </p>

              {/* Simulated Receipt */}
              <div className="w-full bg-white border-2 border-dashed border-gray-200 rounded-2xl p-5 mb-8 text-left font-mono text-xs text-gray-800 shadow-sm relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900 text-jollibee-yellow font-display text-[10px] uppercase font-bold py-1 px-3.5 rounded-full whitespace-nowrap">
                  Receipt Summary
                </div>

                <div className="border-b border-gray-150 pb-3 mb-3 text-center mt-2">
                  <div className="text-base font-bold font-sans text-jollibee-red">Jollibee Foods Inc.</div>
                  <div className="text-[10px] text-gray-400 mt-0.5">EST. June 02, 2026 07:05</div>
                  <div className="text-gray-950 font-bold mt-1.5 font-sans">ORDER NUM: {orderNumber}</div>
                </div>

                <div className="space-y-2 mb-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="line-clamp-1">{item.quantity}x {item.menuItem.name} ({item.selectedSize})</span>
                      <span>₱{calculateItemPrice(item)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-150 pt-3 space-y-1.5">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal:</span>
                    <span>₱{subtotal}</span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between text-gray-500">
                      <span>Delivery Service:</span>
                      <span>₱{deliveryFee}</span>
                    </div>
                  )}
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Promo Discount:</span>
                      <span>-₱{discountAmount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-sm text-gray-950 border-t border-dashed border-gray-200 pt-2 font-sans">
                    <span>TOTAL AMOUNT:</span>
                    <span className="text-jollibee-red">₱{grandTotal}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-150 text-center font-sans text-[10px] text-gray-400">
                  <p>Customer: {name}</p>
                  <p className="mt-0.5">Phone: {phone}</p>
                  <p className="mt-0.5 uppercase tracking-wider text-green-600 font-bold">Fulfillment: {deliveryType}</p>
                </div>
              </div>

              <button
                onClick={handleRestartOrder}
                className="w-full bg-jollibee-red hover:bg-jollibee-darkred text-white py-3.5 rounded-full font-display font-semibold transition active:scale-95 shadow-md flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer"
              >
                <span>Order Something Else</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          ) : (
            <>
              {/* Shopping mode */}
              {cartItems.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                  <div className="text-7xl mb-4 animate-bounce select-none">🐝</div>
                  <h3 className="text-xl font-display font-bold text-gray-950">
                    Your Jolly Bag is Empty!
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm mt-2 max-w-xs font-semibold">
                    Bring home happiness. Browse our famous menu highlights and add chicken, spaghetti, or pies now!
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 bg-jollibee-yellow text-jollibee-red font-display hover:scale-105 active:scale-95 font-bold px-6 py-3 rounded-full transition shadow-md uppercase tracking-wider text-xs cursor-pointer"
                  >
                    Explore Popular Favorites
                  </button>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto p-5 space-y-6">
                  
                  {/* Cart List */}
                  <div className="space-y-3">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">
                      Ordered Highlights ({cartItems.length})
                    </p>
                    
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white border border-gray-150 rounded-2xl p-4 shadow-xs flex gap-3 relative overflow-hidden group"
                      >
                        {/* Emoji container */}
                        <div className="text-3xl bg-jollibee-cream border-2 border-dashed border-gray-100 rounded-xl p-2.5 flex items-center justify-center self-start shadow-inner shrink-0 leading-none">
                          {item.menuItem.emoji}
                        </div>

                        {/* Title and control parameters */}
                        <div className="flex-1 pr-4">
                          <h4 className="font-display font-semibold text-gray-950 text-sm md:text-base leading-snug">
                            {item.menuItem.name}
                          </h4>
                          
                          {/* Size Selection Toggle inside card */}
                          <div className="flex items-center gap-1.5 mt-2">
                            {(["Regular", "Large", "BFF Size", "Family Size"] as const).map((sz) => {
                              const sizeCost = sz === "Large" ? 25 : sz === "BFF Size" ? 45 : sz === "Family Size" ? 95 : 0;
                              return (
                                <button
                                  key={sz}
                                  onClick={() => onUpdateSize(item.id, sz)}
                                  className={`text-[9px] px-2 py-0.5 rounded-full font-bold transition border cursor-pointer ${
                                    item.selectedSize === sz
                                      ? "bg-jollibee-red text-white border-jollibee-red shadow-xs"
                                      : "bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-250"
                                  }`}
                                  title={sizeCost > 0 ? `+₱${sizeCost}` : "Included in Base Cost"}
                                >
                                  {sz}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex items-center justify-between mt-4">
                            <span className="text-base font-mono font-bold text-jollibee-red">
                              ₱{calculateItemPrice(item) / item.quantity}
                              <span className="text-[10px] text-gray-400 font-normal font-sans ml-1">each</span>
                            </span>

                            {/* Quantity buttons */}
                            <div className="flex items-center gap-2 bg-gray-100 rounded-full py-1 px-2.5 border border-gray-200">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="text-gray-500 hover:text-jollibee-red p-0.5 rounded-full transition cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              
                              <span className="font-mono text-xs font-bold text-gray-900 w-5 text-center">
                                {item.quantity}
                              </span>

                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="text-gray-500 hover:text-jollibee-red p-0.5 rounded-full transition cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Direct delete button */}
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="absolute top-3 right-3 text-gray-400 hover:text-jollibee-red p-1 rounded-full transition cursor-pointer"
                          title="Delete from list"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Parameters / Selection */}
                  <div className="bg-white rounded-2xl border border-gray-150 p-4 shadow-xs">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3.5">
                      Fulfillment Method
                    </p>

                    <div className="grid grid-cols-3 gap-2">
                      {(["Delivery", "Pick-Up", "Dine-In"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setDeliveryType(type)}
                          className={`py-2 px-1 text-center font-display text-xs font-bold rounded-xl transition border uppercase tracking-wide cursor-pointer ${
                            deliveryType === type
                              ? "bg-jollibee-red text-white border-jollibee-red shadow-sm"
                              : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                          }`}
                        >
                          {type === "Delivery" ? "🚚 Delivery" : type === "Pick-Up" ? "🥡 Takeout" : "🍽️ Dine-In"}
                        </button>
                      ))}
                    </div>

                    {deliveryType === "Delivery" && (
                      <p className="text-[10px] text-gray-400 mt-2.5 font-sans font-medium text-center font-mono">
                        ⚡ ₱49 flat-rate delivery flat fee applied
                      </p>
                    )}
                  </div>

                  {/* Coupon Codes panel */}
                  <form onSubmit={handleApplyCoupon} className="bg-white rounded-2xl border border-gray-150 p-4 shadow-xs">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                      Have a Coupon/Discount Code?
                    </p>
                    
                    <div className="flex gap-2.5">
                      <input
                        type="text"
                        placeholder="ENTER e.g., BIDA"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm uppercase font-semibold font-mono focus:outline-hidden text-gray-900 focus:bg-white focus:ring-2 focus:ring-jollibee-yellow/40 transition"
                      />
                      
                      <button
                        type="submit"
                        className="bg-jollibee-yellow hover:bg-jollibee-yellow/90 text-jollibee-red font-display font-bold text-xs uppercase px-4.5 py-2.5 rounded-xl transition cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>

                    {couponError && (
                      <p className="text-red-500 font-semibold font-mono text-[10px] mt-2">
                        {couponError}
                      </p>
                    )}
                    {couponSuccess && (
                      <p className="text-green-600 font-semibold font-sans text-xs mt-2">
                        {couponSuccess}
                      </p>
                    )}
                  </form>

                  {/* Contact / Delivery details form */}
                  <form onSubmit={handlePlaceOrder} className="bg-white rounded-2xl border border-gray-150 p-4 shadow-xs space-y-3">
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      Checkout Information
                    </p>

                    <div>
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Maria Clara"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-950 focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-jollibee-red/30 transition mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Mobile Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 0917-123-4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-950 focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-jollibee-red/30 transition mt-1"
                      />
                    </div>

                    {deliveryType === "Delivery" && (
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase">Delivery Address</label>
                        <textarea
                          required
                          placeholder="e.g. Unit 3B, Sunshine Place, Quezon City, Manila"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          rows={2}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-950 focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-jollibee-red/30 transition mt-1"
                        />
                      </div>
                    )}

                    {/* Bill breakdown summary */}
                    <div className="bg-jollibee-cream rounded-xl p-3.5 space-y-2 border border-gray-100 font-mono text-xs text-gray-700">
                      <div className="flex justify-between">
                        <span>Cart Subtotal</span>
                        <span>₱{subtotal}</span>
                      </div>
                      
                      {deliveryFee > 0 && (
                        <div className="flex justify-between">
                          <span>Delivery Fee</span>
                          <span>+₱{deliveryFee}</span>
                        </div>
                      )}

                      {appliedDiscount > 0 && (
                        <div className="flex justify-between text-green-600 font-sans font-semibold">
                          <span>Coupon Discount (15%)</span>
                          <span>-₱{discountAmount.toFixed(0)}</span>
                        </div>
                      )}

                      <div className="flex justify-between font-bold text-sm text-gray-950 pt-2 border-t border-dashed border-gray-200 font-sans">
                        <span>Grand Total</span>
                        <span className="text-jollibee-red">₱{grandTotal}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isCheckingOut}
                      className="w-full bg-jollibee-yellow hover:bg-jollibee-yellow/95 text-jollibee-red font-display text-sm font-bold py-4 px-4 rounded-xl transition active:scale-95 shadow-md flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer disabled:opacity-50 mt-4"
                    >
                      {isCheckingOut ? (
                        <span>Processing Food Order...</span>
                      ) : (
                        <>
                          <span>Submit Order & Pay</span>
                          <ClipboardCheck className="w-5 h-5 shrink-0" />
                        </>
                      )}
                    </button>
                  </form>

                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
