"use client";

import { useEffect, useState } from "react";
import { getCoupons, saveCoupons, type AdminCoupon } from "@/lib/admin-store";
import toast from "react-hot-toast";
import { Plus, Trash2, X } from "lucide-react";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<AdminCoupon[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    code: "",
    type: "percentage" as "percentage" | "flat",
    value: 10,
    minOrder: 0,
    maxDiscount: 0,
  });

  useEffect(() => {
    setCoupons(getCoupons());
  }, []);

  const handleAdd = () => {
    if (!form.code.trim()) {
      toast.error("Code is required");
      return;
    }
    const newCoupon: AdminCoupon = {
      id: `c-${Date.now()}`,
      code: form.code.toUpperCase().trim(),
      type: form.type,
      value: form.value,
      minOrder: form.minOrder,
      maxDiscount: form.type === "percentage" && form.maxDiscount > 0 ? form.maxDiscount : undefined,
      isActive: true,
    };
    const updated = [...coupons, newCoupon];
    saveCoupons(updated);
    setCoupons(updated);
    setShowForm(false);
    setForm({ code: "", type: "percentage", value: 10, minOrder: 0, maxDiscount: 0 });
    toast.success("Coupon created");
  };

  const toggleActive = (id: string) => {
    const updated = coupons.map((c) =>
      c.id === id ? { ...c, isActive: !c.isActive } : c
    );
    saveCoupons(updated);
    setCoupons(updated);
    toast.success("Coupon status updated");
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this coupon?")) return;
    const updated = coupons.filter((c) => c.id !== id);
    saveCoupons(updated);
    setCoupons(updated);
    toast.success("Coupon deleted");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading font-bold text-2xl text-charcoal">Promo Codes</h1>
          <p className="text-gray-500 text-sm mt-1">Create and manage discount coupons</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary !py-2 !px-4 text-sm flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> New Coupon
        </button>
      </div>

      <div className="grid gap-3">
        {coupons.map((c) => (
          <div key={c.id} className="card p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-lg text-flame tracking-wide">
                  {c.code}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    c.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {c.isActive ? "Active" : "Disabled"}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                {c.type === "percentage" ? `${c.value}% off` : `₹${c.value} off`}
                {c.minOrder > 0 && ` · Min order ₹${c.minOrder}`}
                {c.maxDiscount && ` · Max ₹${c.maxDiscount}`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleActive(c.id)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium border ${
                  c.isActive
                    ? "border-gray-200 text-gray-500 hover:bg-gray-50"
                    : "border-green-200 text-green-600 hover:bg-green-50"
                }`}
              >
                {c.isActive ? "Disable" : "Enable"}
              </button>
              <button
                onClick={() => handleDelete(c.id)}
                className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowForm(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-bold text-lg">New Coupon</h2>
              <button onClick={() => setShowForm(false)} className="p-1 rounded-full hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600 block mb-1">Code *</label>
                <input
                  type="text"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 uppercase focus:outline-none focus:ring-2 focus:ring-flame/30"
                  placeholder="e.g. SUMMER20"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as "percentage" | "flat" })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30"
                  >
                    <option value="percentage">Percentage %</option>
                    <option value="flat">Flat ₹</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Value</label>
                  <input
                    type="number"
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30"
                    min={1}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Min Order (₹)</label>
                <input
                  type="number"
                  value={form.minOrder}
                  onChange={(e) => setForm({ ...form, minOrder: Number(e.target.value) })}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30"
                  min={0}
                />
              </div>
              {form.type === "percentage" && (
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Max Discount (₹, optional)</label>
                  <input
                    type="number"
                    value={form.maxDiscount || ""}
                    onChange={(e) => setForm({ ...form, maxDiscount: Number(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-flame/30"
                    min={0}
                  />
                </div>
              )}
            </div>
            <button onClick={handleAdd} className="btn-primary w-full mt-5">
              Create Coupon
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
