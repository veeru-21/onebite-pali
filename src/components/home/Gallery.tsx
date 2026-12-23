"use client";

import { useEffect, useState } from "react";
import { getGallery, type GalleryItem } from "@/lib/admin-store";
import { X } from "lucide-react";

const INITIAL_GALLERY: GalleryItem[] = [
  { id: "g1", url: "/uploads/cafe-exterior.jpg", caption: "Cafe Exterior · Near Shivaji Circle", type: "gallery" },
  { id: "g2", url: "/uploads/cafe-interior.jpg", caption: "AC Seating & Comfortable Dine-in", type: "gallery" },
  { id: "g3", url: "/uploads/cheese-lava-burger.jpg", caption: "Molten Cheese Lava Burger", type: "gallery" },
  { id: "g4", url: "/uploads/paneer-makhani-pizza.jpg", caption: "Fresh 7-Inch Pan Pizzas", type: "gallery" },
  { id: "g5", url: "/uploads/peri-peri-french-fries.jpg", caption: "Crispy Peri Peri Fries", type: "gallery" },
  { id: "g6", url: "/uploads/oreo-crumble-shake.jpg", caption: "Thick Shakes & Mojitos", type: "gallery" },
];

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const saved = getGallery();
    if (saved && saved.length > 0) setItems(saved);
  }, []);

  return (
    <section id="gallery" className="py-14 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-charcoal">
            Cafe & Food Gallery
          </h2>
          <p className="text-gray-500 mt-1">
            Experience the vibe & signature dishes at our Pali outlet
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {items.map((g) => (
            <div
              key={g.id}
              onClick={() => setSelected(g)}
              className="card aspect-[4/3] relative overflow-hidden cursor-pointer group hover:shadow-card-hover transition-all"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.url}
                alt={g.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex flex-col justify-end p-4">
                <p className="font-heading font-semibold text-white text-sm sm:text-base">
                  {g.caption}
                </p>
                <p className="text-xs text-white/75">Click to view</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.url}
              alt={selected.caption}
              className="w-full max-h-[75vh] object-contain bg-charcoal"
            />
            <div className="p-4 bg-white flex items-center justify-between">
              <p className="font-heading font-bold text-charcoal text-lg">
                {selected.caption}
              </p>
              <span className="text-xs text-gray-400">One Bite · Pali</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
