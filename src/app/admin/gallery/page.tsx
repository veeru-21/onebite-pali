"use client";

import { useEffect, useState, useRef } from "react";
import { getGallery, saveGallery, type GalleryItem } from "@/lib/admin-store";
import toast from "react-hot-toast";
import { Plus, Trash2, Upload, Image as ImageIcon } from "lucide-react";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [caption, setCaption] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setItems(getGallery());
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Max 5 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const newItem: GalleryItem = {
        id: `g-${Date.now()}`,
        url: reader.result as string,
        caption: caption || "Cafe photo",
        type: "gallery",
      };
      const updated = [...items, newItem];
      saveGallery(updated);
      setItems(updated);
      setCaption("");
      toast.success("Photo added to gallery");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleDelete = (id: string) => {
    if (!confirm("Remove this photo?")) return;
    const updated = items.filter((i) => i.id !== id);
    saveGallery(updated);
    setItems(updated);
    toast.success("Photo removed");
  };

  const setAsHero = (id: string) => {
    const updated = items.map((i) => ({
      ...i,
      type: (i.id === id ? "hero" : i.type === "hero" ? "gallery" : i.type) as "hero" | "gallery",
    }));
    saveGallery(updated);
    setItems(updated);
    toast.success("Hero banner updated");
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading font-bold text-2xl text-charcoal">Gallery Manager</h1>
        <p className="text-gray-500 text-sm mt-1">
          Upload cafe & food photos · Set hero banner
        </p>
      </div>

      {/* Upload */}
      <div className="card p-5 mb-6">
        <h2 className="font-heading font-semibold mb-3">Add Photo</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Caption (optional)"
            className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flame/30"
          />
          <button
            onClick={() => fileRef.current?.click()}
            className="btn-primary !py-2 !px-4 text-sm flex items-center gap-1.5 justify-center"
          >
            <Upload className="w-4 h-4" /> Upload Photo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleUpload}
          />
        </div>
        <p className="text-xs text-gray-400 mt-2">JPG, PNG, WebP · Max 5 MB</p>
      </div>

      {/* Grid */}
      {items.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No photos yet</p>
          <p className="text-sm mt-1">Upload photos of the cafe, seating, and dishes</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.id} className="card relative group overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt={item.caption}
                className="w-full aspect-square object-cover"
              />
              {item.type === "hero" && (
                <span className="absolute top-2 left-2 bg-flame text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  Hero
                </span>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                <p className="text-white text-xs text-center">{item.caption}</p>
                {item.type !== "hero" && (
                  <button
                    onClick={() => setAsHero(item.id)}
                    className="text-xs bg-white text-charcoal px-3 py-1 rounded-full font-medium"
                  >
                    Set as Hero
                  </button>
                )}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-xs bg-red-500 text-white px-3 py-1 rounded-full font-medium flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
