"use client";

import { useEffect, useState } from "react";
import {
  getOrders,
  updateOrderStatus,
  type AdminOrder,
  type OrderStatus,
} from "@/lib/admin-store";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

const STATUSES: OrderStatus[] = [
  "New",
  "Preparing",
  "Ready",
  "Out for Delivery",
  "Completed",
  "Cancelled",
];

const STATUS_COLORS: Record<OrderStatus, string> = {
  New: "bg-blue-100 text-blue-700",
  Preparing: "bg-yellow-100 text-yellow-700",
  Ready: "bg-green-100 text-green-700",
  "Out for Delivery": "bg-purple-100 text-purple-700",
  Completed: "bg-gray-100 text-gray-600",
  Cancelled: "bg-red-100 text-red-700",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [filter, setFilter] = useState<OrderStatus | "All">("All");

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  const handleStatus = (orderId: string, status: OrderStatus) => {
    const updated = updateOrderStatus(orderId, status);
    setOrders(updated);
    toast.success(`Order ${orderId} → ${status}`);
  };

  const filtered =
    filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading font-bold text-2xl text-charcoal">Orders</h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage incoming orders · Update status with one click
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto mb-6 pb-1">
        {(["All", ...STATUSES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === s
                ? "bg-flame text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-flame"
            }`}
          >
            {s}
            {s !== "All" && (
              <span className="ml-1 text-xs opacity-70">
                ({orders.filter((o) => o.status === s).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          <p className="text-4xl mb-3">📦</p>
          <p className="font-medium">No orders found</p>
          <p className="text-sm mt-1">
            Orders placed via the website checkout will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <div key={order.orderId} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <p className="font-heading font-bold text-lg">{order.orderId}</p>
                  <p className="text-sm text-gray-500">
                    {order.customer.name} · {order.customer.phone}
                    {order.mode === "DineIn" && order.tableNumber && (
                      <> · Table {order.tableNumber}</>
                    )}
                    {order.mode === "Delivery" && order.customer.address && (
                      <> · {order.customer.address}</>
                    )}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {order.mode} · {new Date(order.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-heading font-bold text-lg text-flame">
                    {formatPrice(order.total)}
                  </p>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[order.status]}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="bg-offwhite rounded-xl p-3 mb-3 text-sm space-y-1">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                      {item.notes && (
                        <span className="text-gray-400 ml-1">({item.notes})</span>
                      )}
                    </span>
                    <span className="font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                {order.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount {order.couponCode && `(${order.couponCode})`}</span>
                    <span>−{formatPrice(order.discount)}</span>
                  </div>
                )}
              </div>

              {/* Status buttons */}
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatus(order.orderId, s)}
                    disabled={order.status === s}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-colors disabled:opacity-40 ${
                      order.status === s
                        ? STATUS_COLORS[s] + " border-transparent"
                        : "bg-white border-gray-200 text-gray-600 hover:border-flame hover:text-flame"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
