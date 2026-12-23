import Link from "next/link";
import { Phone, MapPin, Instagram, Clock } from "lucide-react";
import { STORE_INFO } from "@/lib/menu-data";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-extrabold mb-2">
              <span className="text-flame">ONE</span>
              <span className="text-cheese">BITE</span>
            </h3>
            <p className="text-sm text-gray-400 mb-4">{STORE_INFO.tagline}</p>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className="text-yellow-400">★</span>
              <span>{STORE_INFO.rating} / 5.0</span>
              <span className="text-gray-500">({STORE_INFO.reviewCount}+ reviews)</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">Avg. cost for two: {STORE_INFO.avgCostForTwo}</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-3">Visit Us</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <a href={`tel:${STORE_INFO.phone}`} className="flex items-start gap-2 hover:text-flame transition-colors">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                {STORE_INFO.phone}
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{STORE_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{STORE_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <Link href="/menu" className="hover:text-flame transition-colors">Full Menu</Link>
              <Link href="/reservation" className="hover:text-flame transition-colors">Book a Table</Link>
              <a href={STORE_INFO.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-flame transition-colors">
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <a href={STORE_INFO.socialLinks.zomato} target="_blank" rel="noopener noreferrer" className="hover:text-flame transition-colors">Order on Zomato</a>
              <a href={STORE_INFO.socialLinks.swiggy} target="_blank" rel="noopener noreferrer" className="hover:text-flame transition-colors">Order on Swiggy</a>
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {STORE_INFO.facilities.map((f) => (
            <span key={f} className="text-xs bg-white/10 px-3 py-1 rounded-full text-gray-300">
              {f}
            </span>
          ))}
        </div>

        <div className="border-t border-white/10 pt-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} One Bite by burger mart · Pali, Rajasthan · 100% Pure Veg
        </div>
      </div>
    </footer>
  );
}
