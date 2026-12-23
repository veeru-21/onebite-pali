"use client";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Hero from "@/components/home/Hero";
import Bestsellers from "@/components/home/Bestsellers";
import Gallery from "@/components/home/Gallery";
import Reviews from "@/components/home/Reviews";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export default function HomePage() {
  const { itemCount, toggleCart } = useCart();

  return (
    <>
      <Header cartCount={itemCount} onCartClick={() => toggleCart(true)} />
      <main>
        <Hero />
        <Bestsellers />
        <Gallery />
        <Reviews />

        {/* CTA strip */}
        <section className="py-12 bg-flame text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-heading font-bold text-2xl">Hungry? Order now or book a table!</h2>
              <p className="text-white/80 mt-1">Open daily 11 AM – 11 PM · Near Shivaji Circle, Pali</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/menu" className="bg-white text-flame font-semibold px-6 py-3 rounded-full hover:bg-cheese transition-colors">
                Order Online
              </Link>
              <Link href="/reservation" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-flame transition-colors flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Book Table
              </Link>
              <a href="tel:+919116880598" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-flame transition-colors flex items-center gap-2">
                <Phone className="w-4 h-4" /> Call
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg md:hidden z-40 safe-area-pb">
        <div className="flex justify-around py-2">
          <Link href="/" className="flex flex-col items-center text-xs text-flame font-medium py-1">
            <span className="text-lg">🏠</span> Home
          </Link>
          <Link href="/menu" className="flex flex-col items-center text-xs text-gray-500 py-1">
            <span className="text-lg">📋</span> Menu
          </Link>
          <button onClick={() => toggleCart(true)} className="flex flex-col items-center text-xs text-gray-500 py-1 relative">
            <span className="text-lg">🛒</span> Cart
            {itemCount > 0 && (
              <span className="absolute top-0 right-2 bg-flame text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          <Link href="/reservation" className="flex flex-col items-center text-xs text-gray-500 py-1">
            <span className="text-lg">📅</span> Book
          </Link>
        </div>
      </nav>
      <div className="h-16 md:hidden" /> {/* spacer for bottom nav */}
    </>
  );
}
