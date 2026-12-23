"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import VegBadge from "@/components/shared/VegBadge";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import type { MenuItemData } from "@/lib/menu-data";
import toast from "react-hot-toast";

interface Props {
  item: MenuItemData;
}

export default function MenuItemCard({ item }: Props) {
  const { addItem, items, updateQty } = useCart();
  const cartItem = items.find((i) => i.id === item.id);
  const qty = cartItem?.quantity || 0;
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    if (!item.inStock) {
      toast.error("Currently out of stock");
      return;
    }
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    });
    toast.success(`${item.name} added!`);
  };

  return (
    <div className="card flex flex-col h-full group">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-flame/20 to-cheese/20 text-4xl">
            🍔
          </div>
        )}
        {item.isBestseller && (
          <span className="bestseller-tag">★ Bestseller</span>
        )}
        {!item.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-charcoal font-semibold px-3 py-1 rounded-full text-sm">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start gap-2 mb-1">
          <VegBadge className="mt-1 shrink-0" />
          <h3 className="font-heading font-semibold text-charcoal leading-tight">
            {item.name}
          </h3>
        </div>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3 flex-1">
          {item.description}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <span className="font-heading font-bold text-lg text-charcoal">
            {formatPrice(item.price)}
          </span>

          {qty === 0 ? (
            <button
              onClick={handleAdd}
              disabled={!item.inStock}
              className="btn-primary !py-2 !px-4 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-flame/10 rounded-full px-1">
              <button
                onClick={() => updateQty(item.id, qty - 1)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-flame/20 transition-colors"
                aria-label="Decrease"
              >
                <Minus className="w-4 h-4 text-flame" />
              </button>
              <span className="font-semibold w-6 text-center text-charcoal">{qty}</span>
              <button
                onClick={() => updateQty(item.id, qty + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-flame/20 transition-colors"
                aria-label="Increase"
              >
                <Plus className="w-4 h-4 text-flame" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
