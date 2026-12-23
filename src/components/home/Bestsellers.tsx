"use client";

import Link from "next/link";
import MenuItemCard from "@/components/menu/MenuItemCard";
import { BESTSELLERS } from "@/lib/menu-data";

export default function Bestsellers() {
  return (
    <section className="py-14 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-charcoal">
              Our Bestsellers
            </h2>
            <p className="text-gray-500 mt-1">Most loved by Pali foodies</p>
          </div>
          <Link href="/menu" className="text-flame font-semibold text-sm hover:underline hidden sm:block">
            View Full Menu →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {BESTSELLERS.slice(0, 8).map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link href="/menu" className="btn-primary inline-block">
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
