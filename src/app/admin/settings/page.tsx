"use client";

import { useEffect, useState } from "react";
import { getSettings, saveSettings, type AdminSettings } from "@/lib/admin-store";
import toast from "react-hot-toast";
import { Save } from "lucide-react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<AdminSettings | null>(null);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  if (!settings) {
    return <div className="text-gray-400 animate-pulse">Loading settings...</div>;
  }

  const handleChange = (field: keyof AdminSettings, value: string | number | boolean) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = () => {
    saveSettings(settings);
    toast.success("Settings saved!");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading font-bold text-2xl text-charcoal">Store Settings</h1>
          <p className="text-gray-500 text-sm mt-1">
            Update contact info, delivery charges, and store status
          </p>
        </div>
        <button onClick={handleSave} className="btn-primary !py-2 !px-4 text-sm flex items-center gap-1.5">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="space-y-6 max-w-xl">
        {/* Toggles */}
        <section className="card p-5 space-y-4">
          <h2 className="font-heading font-semibold">Store Status</h2>
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <p className="font-medium text-sm">Accepting Online Orders</p>
              <p className="text-xs text-gray-400">Turn off to pause new orders</p>
            </div>
            <button
              onClick={() => handleChange("acceptingOrders", !settings.acceptingOrders)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.acceptingOrders ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.acceptingOrders ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <p className="font-medium text-sm">Store Open</p>
              <p className="text-xs text-gray-400">Manual override for open/closed badge</p>
            </div>
            <button
              onClick={() => handleChange("isOpen", !settings.isOpen)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                settings.isOpen ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.isOpen ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </label>
        </section>

        {/* Announcement */}
        <section className="card p-5 space-y-3">
          <h2 className="font-heading font-semibold">Announcement Bar</h2>
          <input
            type="text"
            value={settings.announcement}
            onChange={(e) => handleChange("announcement", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flame/30"
            placeholder="e.g. Free Choco Lava on orders above ₹499"
          />
        </section>

        {/* Contact */}
        <section className="card p-5 space-y-3">
          <h2 className="font-heading font-semibold">Contact & Delivery</h2>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Brand Name</label>
            <input
              type="text"
              value={settings.brandName}
              onChange={(e) => handleChange("brandName", e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flame/30"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => handleChange("tagline", e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flame/30"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Phone</label>
            <input
              type="text"
              value={settings.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flame/30"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Address</label>
            <textarea
              value={settings.address}
              onChange={(e) => handleChange("address", e.target.value)}
              rows={2}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flame/30"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 block mb-1">Delivery Charge (₹)</label>
            <input
              type="number"
              value={settings.deliveryCharge}
              onChange={(e) => handleChange("deliveryCharge", Number(e.target.value))}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-flame/30"
              min={0}
            />
          </div>
        </section>

        <button onClick={handleSave} className="btn-primary w-full">
          Save All Settings
        </button>
      </div>
    </div>
  );
}
