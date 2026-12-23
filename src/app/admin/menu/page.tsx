"use client";

import { useEffect, useState, useRef } from "react";
import {
  getMenuItems,
  saveMenuItems,
  updateMenuItem,
  addMenuItem,
  deleteMenuItem,
} from "@/lib/admin-store";
import type { MenuItemData, MenuCategory } from "@/lib/menu-data";
import { CATEGORIES } from "@/lib/menu-data";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Star, Package, X, Upload } from "lucide-react";

const EMPTY_FORM: Partial<MenuItemData> = {
  name: "",
  description: "",
  price: 0,
  category: "Burgers",
  image: "",
  isBestseller: false,
  inStock: true,
  isVeg: true,
};

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItemData[]>([]);
  const [editing, setEditing] = useState<MenuItemData | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [form, setForm] = useState<Partial<MenuItemData>>(EMPTY_FORM);
  const [filterCat, setFilterCat] = useState<string>("All");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setItems(getMenuItems());
  }, []);

  const openEdit = (item: MenuItemData) => {
    setEditing(item);
    setForm({ ...item });
    setIsNew(false);
  };

  const openNew = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM });
    setIsNew(true);
  };

  const closeModal = () => {
    setEditing(null);
    setIsNew(false);
    setForm(EMPTY_FORM);
  };

  const handleSave = () => {
    if (!form.name?.trim() || !form.price || form.price <= 0) {
      toast.error("Name and valid price are required");
      return;
    }

    if (isNew) {
      const newItem: MenuItemData = {
        id: `item-${Date.now()}`,
        name: form.name!,
        slug: form.name!.toLowerCase().replace(/\s+/g, "-"),
        description: form.description || "",
        price: Number(form.price),
        category: (form.category as MenuCategory) || "Burgers",
        image:
          form.image ||
          `https://placehold.co/400x300/FF5722/FFFFFF/png?text=${encodeURIComponent(form.name!.slice(0, 15))}`,
        isBestseller: form.isBestseller || false,
        inStock: form.inStock !== false,
        isVeg: true,
      };
      const updated = addMenuItem(newItem);
      setItems(updated);
      toast.success("Item added!");
    } else if (editing) {
      const updated = updateMenuItem(editing.id, {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        category: form.category as MenuCategory,
        image: form.image,
        isBestseller: form.isBestseller,
        inStock: form.inStock,
      });
      setItems(updated);
      toast.success("Item updated!");
    }
    closeModal();
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this menu item?")) return;
    const updated = deleteMenuItem(id);
    setItems(updated);
    toast.success("Item deleted");
  };

  const toggleField = (id: string, field: "isBestseller" | "inStock") => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    const updated = updateMenuItem(id, { [field]: !item[field] });
    setItems(updated);
    toast.success(`${field === "isBestseller" ? "Bestseller" : "Stock"} updated`);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5 MB");
      return;
    }
    // Convert to base64 data URL for local preview/storage
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({ ...f, image: reader.result as string }));
      toast.success("Image loaded — click Save to apply");
    };
    reader.readAsDataURL(file);
  };

  const filtered =
    filterCat === "All" ? items : items.filter((i) => i.category === filterCat);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-heading font-bold text-2xl text-charcoal">Menu Manager</h1>
          <p className="text-gray-500 text-sm mt-1">
            {items.length} items · Add, edit, toggle stock & bestsellers
          </p>
        </div>
        <button onClick={openNew} className="btn-primary !py-2 !px-4 text-sm flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Item
        </button>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto mb-4 pb-1">
        {(["All", ...CATEGORIES.filter((c) => c !== "All")] as string[]).map((c) => (
          <button
            key={c}
            onClick={() => setFilterCat(c)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium ${
              filterCat === c
                ? "bg-flame text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-flame"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-500">Item</th>
                <th className="px-4 py-3 font-medium text-gray-500">Category</th>
                <th className="px-4 py-3 font-medium text-gray-500">Price</th>
                <th className="px-4 py-3 font-medium text-gray-500 text-center">Stock</th>
                <th className="px-4 py-3 font-medium text-gray-500 text-center">Bestseller</th>
                <th className="px-4 py-3 font-medium text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "https://placehold.co/40x40/FF5722/fff?text=OB";
                          }}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-charcoal">{item.name}</p>
                        <p className="text-xs text-gray-400 line-clamp-1 max-w-[200px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{item.category}</td>
                  <td className="px-4 py-3 font-semibold">{formatPrice(item.price)}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => toggleField(item.id, "inStock")}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        item.inStock ? "bg-green-500" : "bg-gray-300"
                      }`}
                      title={item.inStock ? "In Stock" : "Out of Stock"}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          item.inStock ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => toggleField(item.id, "isBestseller")}
                      className={`p-1.5 rounded-full transition-colors ${
                        item.isBestseller
                          ? "text-yellow-500 bg-yellow-50"
                          : "text-gray-300 hover:text-yellow-400"
                      }`}
                      title="Toggle Bestseller"
                    >
                      <Star className={`w-4 h-4 ${item.isBestseller ? "fill-yellow-400" : ""}`} />
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openEdit(item)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Add Modal */}
      {(editing || isNew) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-bold text-lg">
                {isNew ? "Add Menu Item" : "Edit Item"}
              </h2>
              <button onClick={closeModal} className="p-1 rounded-full hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600 block mb-1">Name *</label>
                <input
                  type="text"
                  value={form.name || ""}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Description</label>
                <textarea
                  value={form.description || ""}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={2}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    value={form.price || ""}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                    min={0}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Category</label>
                  <select
                    value={form.category || "Burgers"}
                    onChange={(e) => setForm({ ...form, category: e.target.value as MenuCategory })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image upload */}
              <div>
                <label className="text-sm text-gray-600 block mb-1">Photo</label>
                {form.image && (
                  <div className="mb-2 relative w-full h-32 rounded-xl overflow-hidden bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-1.5 text-sm border border-gray-200 rounded-xl px-3 py-2 hover:border-flame hover:text-flame transition-colors"
                  >
                    <Upload className="w-4 h-4" /> Upload Image
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG or WebP · Max 5 MB</p>
              </div>

              <div className="flex gap-4 pt-1">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isBestseller || false}
                    onChange={(e) => setForm({ ...form, isBestseller: e.target.checked })}
                    className="accent-flame"
                  />
                  Bestseller
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.inStock !== false}
                    onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                    className="accent-green-500"
                  />
                  In Stock
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={closeModal} className="flex-1 border border-gray-200 rounded-full py-2.5 text-sm font-medium hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleSave} className="flex-1 btn-primary !py-2.5 text-sm">
                {isNew ? "Add Item" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
