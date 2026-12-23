"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { formatPrice } from "@/lib/utils";
import { STORE_INFO } from "@/lib/menu-data";
import { CheckCircle, MessageCircle, Home, Phone } from "lucide-react";
import Link from "next/link";

interface OrderData {
  orderId: string;
  items: { name: string; quantity: number; price: number }[];
  customer: { name: string; phone: string; address?: string };
  mode: string;
  tableNumber?: string;
  subtotal: number;
  tax: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  couponCode?: string;
  notes?: string;
  status: string;
  createdAt: string;
}

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.id as string;
  const [order, setOrder] = useState<OrderData | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(`order-${orderId}`);
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, [orderId]);

  const whatsappText = order
    ? encodeURIComponent(
        `Hi One Bite! I just placed order *${order.orderId}*\n` +
          `Name: ${order.customer.name}\n` +
          `Phone: ${order.customer.phone}\n` +
          `Mode: ${order.mode}\n` +
          `Total: ₹${order.total}\n` +
          `Items: ${order.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}`
      )
    : "";

  if (!order) {
    return (
      <>
        <Header />
        <main className="pt-28 pb-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 mb-4">Order not found</p>
            <Link href="/" className="btn-primary">
              Go Home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 min-h-screen bg-offwhite">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <div className="card p-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="font-heading font-bold text-2xl text-charcoal mb-1">
              Order Confirmed!
            </h1>
            <p className="text-gray-500 mb-6">Thank you, {order.customer.name}</p>

            <div className="bg-flame/10 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600">Order ID</p>
              <p className="font-heading font-bold text-xl text-flame tracking-wide">
                {order.orderId}
              </p>
            </div>

            <div className="text-left space-y-2 text-sm mb-6 border-t border-b py-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Mode</span>
                <span className="font-medium">
                  {order.mode === "DineIn" ? `Dine-In (Table ${order.tableNumber})` : order.mode}
                </span>
              </div>
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({order.couponCode})</span>
                  <span>−{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-base pt-2">
                <span>Total</span>
                <span className="text-flame">{formatPrice(order.total)}</span>
              </div>
            </div>

            <p className="text-sm text-gray-500 mb-6">
              We&apos;ll prepare your order shortly. You can also share the order details on WhatsApp.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/${STORE_INFO.whatsapp}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" /> Share on WhatsApp
              </a>
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="btn-outline flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Cafe
              </a>
              <Link href="/" className="text-sm text-gray-500 hover:text-flame flex items-center justify-center gap-1 mt-2">
                <Home className="w-4 h-4" /> Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
