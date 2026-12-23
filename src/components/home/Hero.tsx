"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isStoreOpenNow } from "@/lib/utils";
import { STORE_INFO } from "@/lib/menu-data";
import { MapPin, Star } from "lucide-react";

export default function Hero() {
  const [openNow, setOpenNow] = useState(true);

  useEffect(() => {
    setOpenNow(isStoreOpenNow());
    const id = setInterval(() => setOpenNow(isStoreOpenNow()), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-br from-charcoal via-charcoal to-zinc-900 text-white">
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-flame/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-cheese/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                  openNow
                    ? "bg-green-500/20 text-green-400 pulse-open"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${openNow ? "bg-green-400" : "bg-red-400"}`} />
                {openNow ? "Open Now" : "Closed"}
              </span>
              <span className="inline-flex items-center gap-1 text-xs bg-white/10 px-2.5 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                {STORE_INFO.rating} ({STORE_INFO.reviewCount}+)
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-4">
              <span className="text-flame">ONE</span>
              <span className="text-cheese">BITE</span>
              <br />
              <span className="text-2xl sm:text-3xl font-semibold text-gray-300">
                by burger mart
              </span>
            </h1>

            <p className="text-lg text-gray-300 mb-2 max-w-md">
              {STORE_INFO.tagline}
            </p>
            <p className="flex items-center gap-1.5 text-sm text-gray-400 mb-8">
              <MapPin className="w-4 h-4 text-flame" />
              Near Shivaji Circle, College Road, Pali
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/menu" className="btn-primary">
                Order Now
              </Link>
              <Link href="/reservation" className="btn-outline border-white text-white hover:bg-white hover:text-charcoal">
                Book a Table
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mt-8">
              {["100% Pure Veg", "AC Seating", "Free Parking", "Home Delivery"].map((b) => (
                <span key={b} className="text-xs bg-white/10 px-3 py-1.5 rounded-full text-gray-300">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual – signature items */}
          <div className="relative hidden md:block">
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/menu"
                className="group bg-white/10 backdrop-blur rounded-2xl p-4 transform rotate-[-3deg] hover:rotate-0 transition-all duration-300 border border-white/10 shadow-xl"
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-zinc-800 mb-3">
                  <img
                    src="/uploads/cheese-lava-burger.jpg"
                    alt="Cheese Lava Burger"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <p className="font-heading font-semibold text-center">Cheese Lava Burger</p>
                <p className="text-center text-cheese font-bold">₹129</p>
              </Link>

              <Link
                href="/menu"
                className="group bg-white/10 backdrop-blur rounded-2xl p-4 transform rotate-[3deg] hover:rotate-0 transition-all duration-300 mt-8 border border-white/10 shadow-xl"
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-zinc-800 mb-3">
                  <img
                    src="/uploads/ob-cheese-pizza.jpg"
                    alt="OB Cheese Pizza"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <p className="font-heading font-semibold text-center">OB Cheese Pizza</p>
                <p className="text-center text-cheese font-bold">₹104</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
