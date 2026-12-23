"use client";

import { useState, useMemo } from "react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import MenuItemCard from "@/components/menu/MenuItemCard";
import { useCart } from "@/context/CartContext";
import { MENU_ITEMS, CATEGORIES, type MenuCategory } from "@/lib/menu-data";
import { Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

type SortOption = "default" | "price-asc" | "price-desc";

export default function MenuPage() {
  const { itemCount, toggleCart } = useCart();
  const [category, setCategory] = useState<MenuCategory | "All">("All");
  const [search, setSearch] = useState("");
  const [bestsellersOnly, setBestsellersOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("default");

  const filtered = useMemo(() => {
    let items = [...MENU_ITEMS];

    if (category !== "All") {
      items = items.filter((i) => i.category === category);
    }
    if (bestsellersOnly) {
      items = items.filter((i) => i.isBestseller);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      );
    }
    if (sort === "price-asc") {
      items.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      items.sort((a, b) => b.price - a.price);
    }

    return items;
  }, [category, search, bestsellersOnly, sort]);

  return (
    <>
      <Header cartCount={itemCount} onCartClick={() => toggleCart(true)} />
      <main className="pt-24 pb-20 min-h-screen bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Title */}
          <div className="mb-6">
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-charcoal">
              Our Menu
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              100% Pure Veg · {MENU_ITEMS.length} items
            </p>
          </div>

          {/* Search + filters */}
          <div className="sticky top-20 z-30 bg-offwhite/95 backdrop-blur py-3 -mx-4 px-4 sm:-mx-6 sm:px-6 mb-4 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search burgers, pizza, pasta..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <label className="flex items-center gap-2 text-sm cursor-pointer bg-white border border-gray-200 rounded-full px-3 py-2">
                  <input
                    type="checkbox"
                    checked={bestsellersOnly}
                    onChange={(e) => setBestsellersOnly(e.target.checked)}
                    className="accent-flame"
                  />
                  Bestsellers
                </label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="text-sm border border-gray-200 rounded-full px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-flame/30"
                >
                  <option value="default">Sort</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                </select>
              </div>
            </div>

            {/* Category pills */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    category === cat
                      ? "bg-flame text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-flame hover:text-flame"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <p className="text-sm text-gray-500 mb-4">
            Showing {filtered.length} item{filtered.length !== 1 ? "s" : ""}
            {category !== "All" && ` in ${category}`}
          </p>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <SlidersHorizontal className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="font-medium">No items match your filters</p>
              <button
                onClick={() => {
                  setCategory("All");
                  setSearch("");
                  setBestsellersOnly(false);
                }}
                className="text-flame font-semibold mt-2 hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg md:hidden z-40">
        <div className="flex justify-around py-2">
          <Link href="/" className="flex flex-col items-center text-xs text-gray-500 py-1">
            <span className="text-lg">🏠</span> Home
          </Link>
          <Link href="/menu" className="flex flex-col items-center text-xs text-flame font-medium py-1">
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
      <div className="h-16 md:hidden" />
    </>
  );
}