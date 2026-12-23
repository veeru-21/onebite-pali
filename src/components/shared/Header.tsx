"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, Phone } from "lucide-react";
import { isStoreOpenNow, cn } from "@/lib/utils";

interface HeaderProps {
  cartCount?: number;
  onCartClick?: () => void;
}

export default function Header({ cartCount = 0, onCartClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [openNow, setOpenNow] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpenNow(isStoreOpenNow());
    const interval = setInterval(() => setOpenNow(isStoreOpenNow()), 60000);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/reservation", label: "Book Table" },
    { href: "/#gallery", label: "Gallery" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
      )}
    >
      {/* Announcement bar */}
      <div className="bg-flame text-white text-center text-sm py-1.5 px-4 font-medium">
        Free Choco Lava Cake on orders above ₹499! 🎉
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-cheese shadow-md bg-[#18181B] flex items-center justify-center shrink-0">
              <img
                src="/logo.jpg"
                alt="One Bite by burger mart"
                className="w-full h-full object-cover scale-[1.38] group-hover:scale-[1.45] transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl sm:text-2xl font-heading font-extrabold tracking-tight">
                <span className="text-flame">ONE</span>
                <span className="text-cheese">BITE</span>
              </span>
              <span className="text-[11px] text-gray-500 font-medium">
                by burger mart
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal hover:text-flame transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Open/Closed badge */}
            <span
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full",
                openNow
                  ? "bg-green-100 text-green-700 pulse-open"
                  : "bg-red-100 text-red-700"
              )}
            >
              <span
                className={cn(
                  "w-2 h-2 rounded-full",
                  openNow ? "bg-green-500" : "bg-red-500"
                )}
              />
              {openNow ? "Open Now" : "Closed"}
            </span>

            <a
              href="tel:+919116880598"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-charcoal hover:text-flame"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">+91 91168 80598</span>
            </a>

            <button
              onClick={onCartClick}
              className="relative p-2 rounded-full hover:bg-flame/10 transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5 text-charcoal" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-flame text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col p-4 gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-charcoal py-2 hover:text-flame"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+919116880598"
              className="text-base font-medium text-flame py-2 flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
