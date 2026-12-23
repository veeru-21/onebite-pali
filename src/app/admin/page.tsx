"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getOrders,
  getReservations,
  getMenuItems,
  type AdminOrder,
  type AdminReservation,
} from "@/lib/admin-store";
import { formatPrice } from "@/lib/utils";
import {
  ShoppingBag,
  IndianRupee,
  CalendarCheck,
  TrendingUp,
  Clock,
} from "lucide-react";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [reservations, setReservations] = useState<AdminReservation[]>([]);
  const [menuCount, setMenuCount] = useState(0);

  useEffect(() => {
    setOrders(getOrders());
    setReservations(getReservations());
    setMenuCount(getMenuItems().length);
  }, []);

  const today = new Date().toISOString().slice(0, 10);
  const todayOrders = orders.filter((o) => o.createdAt?.startsWith(today));
  const todayRevenue = todayOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter((o) =>
    ["New", "Preparing", "Ready", "Out for Delivery"].includes(o.status)
  );
  const pendingReservations = reservations.filter((r) => r.status === "Pending");
  const bestsellers = getMenuItems().filter((i) => i.isBestseller);

  const stats = [
    {
      label: "Today's Orders",
      value: todayOrders.length,
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Today's Revenue",
      value: formatPrice(todayRevenue),
      icon: IndianRupee,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Pending Orders",
      value: pendingOrders.length,
      icon: Clock,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Pending Reservations",
      value: pendingReservations.length,
      icon: CalendarCheck,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-charcoal">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Overview of One Bite · Pali outlet
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500">{s.label}</span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="font-heading font-bold text-2xl text-charcoal">{s.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-flame hover:underline">
              View all
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="text-sm text-gray-400 py-6 text-center">
              No orders yet. Orders placed on the website will appear here.
            </p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((o) => (
                <div
                  key={o.orderId}
                  className="flex items-center justify-between text-sm border-b border-gray-50 pb-2"
                >
                  <div>
                    <p className="font-medium">{o.orderId}</p>
                    <p className="text-gray-400 text-xs">
                      {o.customer.name} · {o.mode}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatPrice(o.total)}</p>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        o.status === "New"
                          ? "bg-blue-100 text-blue-700"
                          : o.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : o.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick info */}
        <div className="card p-5">
          <h2 className="font-heading font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-flame" /> Popular Items
          </h2>
          {bestsellers.length === 0 ? (
            <p className="text-sm text-gray-400">No bestsellers marked yet.</p>
          ) : (
            <div className="space-y-2">
              {bestsellers.slice(0, 6).map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="truncate mr-2">{item.name}</span>
                  <span className="font-medium text-flame shrink-0">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 pt-3 border-t text-sm text-gray-500">
            Total menu items: <strong>{menuCount}</strong>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/admin/orders" className="btn-primary !py-2 !px-4 text-sm">
              Manage Orders
            </Link>
            <Link href="/admin/menu" className="btn-outline !py-2 !px-4 text-sm">
              Edit Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}