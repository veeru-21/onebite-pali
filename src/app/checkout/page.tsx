"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { useCart } from "@/context/CartContext";
import { formatPrice, generateOrderId } from "@/lib/utils";
import { STORE_INFO } from "@/lib/menu-data";
import VegBadge from "@/components/shared/VegBadge";
import toast from "react-hot-toast";
import { ArrowLeft, Tag } from "lucide-react";
import Link from "next/link";
import { addOrder } from "@/lib/admin-store";

type OrderMode = "DineIn" | "Takeaway" | "Delivery";

const COUPONS: Record<string, { type: "percentage" | "flat"; value: number; minOrder: number; maxDiscount?: number }> = {
  ONEBITE10: { type: "percentage", value: 10, minOrder: 199, maxDiscount: 50 },
  WELCOME50: { type: "flat", value: 50, minOrder: 299 },
  FREELAVA: { type: "flat", value: 89, minOrder: 499 },
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart, itemCount, toggleCart } = useCart();
  const [mode, setMode] = useState<OrderMode>("Takeaway");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const deliveryCharge = mode === "Delivery" ? STORE_INFO.deliveryCharge : 0;
  const tax = Math.round(subtotal * 0.05); // 5% GST simplified
  const total = Math.max(0, subtotal + tax + deliveryCharge - discount);

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    const coupon = COUPONS[code];
    if (!coupon) {
      toast.error("Invalid coupon code");
      return;
    }
    if (subtotal < coupon.minOrder) {
      toast.error(`Minimum order ₹${coupon.minOrder} required`);
      return;
    }
    let disc = 0;
    if (coupon.type === "percentage") {
      disc = Math.round((subtotal * coupon.value) / 100);
      if (coupon.maxDiscount) disc = Math.min(disc, coupon.maxDiscount);
    } else {
      disc = coupon.value;
    }
    setDiscount(disc);
    setAppliedCoupon(code);
    toast.success(`Coupon applied! You save ${formatPrice(disc)}`);
  };

  const removeCoupon = () => {
    setDiscount(0);
    setAppliedCoupon(null);
    setCouponCode("");
  };

  const placeOrder = async () => {
    if (!name.trim() || !phone.trim()) {
      toast.error("Please enter name and phone");
      return;
    }
    if (mode === "Delivery" && !address.trim()) {
      toast.error("Please enter delivery address");
      return;
    }
    if (mode === "DineIn" && !tableNumber.trim()) {
      toast.error("Please enter table number");
      return;
    }
    if (items.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    setLoading(true);
    const orderId = generateOrderId();

    // In production this would POST to /api/orders
    // For now we store in sessionStorage and redirect
    const order = {
      orderId,
      items,
      customer: { name, phone, address: mode === "Delivery" ? address : undefined },
      mode,
      tableNumber: mode === "DineIn" ? tableNumber : undefined,
      subtotal,
      tax,
      discount,
      deliveryCharge,
      total,
      couponCode: appliedCoupon || undefined,
      notes,
      status: "New",
      createdAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(`order-${orderId}`, JSON.stringify(order));
      // Also save to admin order store
      addOrder({
        orderId: order.orderId,
        items: order.items.map((i: { name: string; quantity: number; price: number; notes?: string }) => ({
          name: i.name,
          quantity: i.quantity,
          price: i.price,
          notes: i.notes,
        })),
        customer: order.customer,
        mode: order.mode,
        tableNumber: order.tableNumber,
        status: "New",
        subtotal: order.subtotal,
        tax: order.tax,
        discount: order.discount,
        deliveryCharge: order.deliveryCharge,
        total: order.total,
        couponCode: order.couponCode,
        notes: order.notes,
        createdAt: order.createdAt,
      });
      clearCart();
      toast.success("Order placed successfully!");
      router.push(`/order/${orderId}`);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <>
        <Header cartCount={0} onCartClick={() => toggleCart(true)} />
        <main className="pt-28 pb-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-5xl mb-4">🛒</p>
            <h1 className="font-heading font-bold text-xl mb-2">Your cart is empty</h1>
            <Link href="/menu" className="btn-primary inline-block mt-4">
              Browse Menu
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header cartCount={itemCount} onCartClick={() => toggleCart(true)} />
      <main className="pt-24 pb-16 min-h-screen bg-offwhite">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/menu" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-flame mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Menu
          </Link>

          <h1 className="font-heading font-bold text-2xl text-charcoal mb-6">Checkout</h1>

          <div className="grid gap-6">
            {/* Order Mode */}
            <section className="card p-5">
              <h2 className="font-heading font-semibold mb-3">Order Type</h2>
              <div className="grid grid-cols-3 gap-2">
                {(["DineIn", "Takeaway", "Delivery"] as OrderMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                      mode === m
                        ? "bg-flame text-white border-flame"
                        : "bg-white text-gray-600 border-gray-200 hover:border-flame"
                    }`}
                  >
                    {m === "DineIn" ? "Dine-In" : m}
                  </button>
                ))}
              </div>
            </section>

            {/* Customer details */}
            <section className="card p-5 space-y-4">
              <h2 className="font-heading font-semibold">Your Details</h2>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                  placeholder="10-digit mobile number"
                />
              </div>
              {mode === "DineIn" && (
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Table Number *</label>
                  <input
                    type="text"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                    placeholder="e.g. 5"
                  />
                </div>
              )}
              {mode === "Delivery" && (
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Delivery Address (Pali) *</label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={2}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                    placeholder="House/Flat, Area, Landmark in Pali"
                  />
                </div>
              )}
              <div>
                <label className="text-sm text-gray-600 block mb-1">Special Notes (optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                  placeholder="e.g. Extra spicy, No onion"
                />
              </div>
            </section>

            {/* Coupon */}
            <section className="card p-5">
              <h2 className="font-heading font-semibold mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4 text-flame" /> Promo Code
              </h2>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                  <span className="text-sm font-medium text-green-700">
                    {appliedCoupon} applied (−{formatPrice(discount)})
                  </span>
                  <button onClick={removeCoupon} className="text-sm text-red-500 hover:underline">
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame uppercase"
                    placeholder="e.g. ONEBITE10"
                  />
                  <button onClick={applyCoupon} className="btn-secondary !py-2.5 !px-5 text-sm">
                    Apply
                  </button>
                </div>
              )}
              <p className="text-xs text-gray-400 mt-2">Try: ONEBITE10 · WELCOME50 · FREELAVA</p>
            </section>

            {/* Order summary */}
            <section className="card p-5">
              <h2 className="font-heading font-semibold mb-3">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="flex items-center gap-1.5">
                      <VegBadge />
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">GST (5%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                {deliveryCharge > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Delivery</span>
                    <span>{formatPrice(deliveryCharge)}</span>
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between font-heading font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span className="text-flame">{formatPrice(total)}</span>
                </div>
              </div>
            </section>

            <button
              onClick={placeOrder}
              disabled={loading}
              className="btn-primary w-full text-center py-4 text-lg disabled:opacity-60"
            >
              {loading ? "Placing Order..." : `Place Order · ${formatPrice(total)}`}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
