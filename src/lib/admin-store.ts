/**
 * Client-side admin data store using localStorage.
 * Syncs with seed menu data. When MongoDB is connected,
 * replace these helpers with API calls to /api/*.
 */

import { MENU_ITEMS, type MenuItemData, STORE_INFO } from "./menu-data";

const KEYS = {
  menu: "onebite-admin-menu",
  orders: "onebite-admin-orders",
  reservations: "onebite-admin-reservations",
  coupons: "onebite-admin-coupons",
  gallery: "onebite-admin-gallery",
  settings: "onebite-admin-settings",
};

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 0 && Array.isArray(fallback) && fallback.length > 0) {
        return fallback;
      }
      return parsed as T;
    }
  } catch { /* ignore */ }
  return fallback;
}

function save<T>(key: string, data: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

// ─── Menu ───────────────────────────────────────────────
export function getMenuItems(): MenuItemData[] {
  return load(KEYS.menu, MENU_ITEMS);
}

export function saveMenuItems(items: MenuItemData[]) {
  save(KEYS.menu, items);
}

export function updateMenuItem(id: string, updates: Partial<MenuItemData>) {
  const items = getMenuItems().map((i) => (i.id === id ? { ...i, ...updates } : i));
  saveMenuItems(items);
  return items;
}

export function addMenuItem(item: MenuItemData) {
  const items = [...getMenuItems(), item];
  saveMenuItems(items);
  return items;
}

export function deleteMenuItem(id: string) {
  const items = getMenuItems().filter((i) => i.id !== id);
  saveMenuItems(items);
  return items;
}

// ─── Orders ─────────────────────────────────────────────
export type OrderStatus = "New" | "Preparing" | "Ready" | "Out for Delivery" | "Completed" | "Cancelled";

export interface AdminOrder {
  orderId: string;
  items: { name: string; quantity: number; price: number; notes?: string }[];
  customer: { name: string; phone: string; address?: string };
  mode: string;
  tableNumber?: string;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  couponCode?: string;
  notes?: string;
  createdAt: string;
}

export function getOrders(): AdminOrder[] {
  return load(KEYS.orders, []);
}

export function saveOrders(orders: AdminOrder[]) {
  save(KEYS.orders, orders);
}

export function addOrder(order: AdminOrder) {
  const orders = [order, ...getOrders()];
  saveOrders(orders);
  return orders;
}

export function updateOrderStatus(orderId: string, status: OrderStatus) {
  const orders = getOrders().map((o) =>
    o.orderId === orderId ? { ...o, status } : o
  );
  saveOrders(orders);
  return orders;
}

// ─── Reservations ───────────────────────────────────────
export type ReservationStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface AdminReservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  specialRequest?: string;
  status: ReservationStatus;
  createdAt: string;
}

export function getReservations(): AdminReservation[] {
  return load(KEYS.reservations, []);
}

export function saveReservations(list: AdminReservation[]) {
  save(KEYS.reservations, list);
}

export function updateReservationStatus(id: string, status: ReservationStatus) {
  const list = getReservations().map((r) =>
    r.id === id ? { ...r, status } : r
  );
  saveReservations(list);
  return list;
}

// ─── Coupons ────────────────────────────────────────────
export interface AdminCoupon {
  id: string;
  code: string;
  type: "percentage" | "flat";
  value: number;
  minOrder: number;
  maxDiscount?: number;
  isActive: boolean;
}

const DEFAULT_COUPONS: AdminCoupon[] = [
  { id: "c1", code: "ONEBITE10", type: "percentage", value: 10, minOrder: 199, maxDiscount: 50, isActive: true },
  { id: "c2", code: "WELCOME50", type: "flat", value: 50, minOrder: 299, isActive: true },
  { id: "c3", code: "FREELAVA", type: "flat", value: 89, minOrder: 499, isActive: true },
];

export function getCoupons(): AdminCoupon[] {
  return load(KEYS.coupons, DEFAULT_COUPONS);
}

export function saveCoupons(list: AdminCoupon[]) {
  save(KEYS.coupons, list);
}

// ─── Gallery ────────────────────────────────────────────
export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  type: "hero" | "gallery";
}

const DEFAULT_GALLERY: GalleryItem[] = [
  { id: "g1", url: "/uploads/cafe-exterior.jpg", caption: "Cafe Exterior · Near Shivaji Circle", type: "gallery" },
  { id: "g2", url: "/uploads/cafe-interior.jpg", caption: "AC Seating & Comfortable Dine-in", type: "gallery" },
  { id: "g3", url: "/uploads/cheese-lava-burger.jpg", caption: "Molten Cheese Lava Burger", type: "gallery" },
  { id: "g4", url: "/uploads/paneer-makhani-pizza.jpg", caption: "Fresh 7-Inch Pan Pizzas", type: "gallery" },
  { id: "g5", url: "/uploads/peri-peri-french-fries.jpg", caption: "Crispy Peri Peri Fries", type: "gallery" },
  { id: "g6", url: "/uploads/oreo-crumble-shake.jpg", caption: "Thick Shakes & Mojitos", type: "gallery" },
];

export function getGallery(): GalleryItem[] {
  return load(KEYS.gallery, DEFAULT_GALLERY);
}

export function saveGallery(list: GalleryItem[]) {
  save(KEYS.gallery, list);
}

// ─── Settings ───────────────────────────────────────────
export interface AdminSettings {
  brandName: string;
  tagline: string;
  phone: string;
  address: string;
  announcement: string;
  deliveryCharge: number;
  acceptingOrders: boolean;
  isOpen: boolean;
  heroImage: string;
}

const DEFAULT_SETTINGS: AdminSettings = {
  brandName: STORE_INFO.brandName,
  tagline: STORE_INFO.tagline,
  phone: STORE_INFO.phone,
  address: STORE_INFO.address,
  announcement: STORE_INFO.announcement,
  deliveryCharge: STORE_INFO.deliveryCharge,
  acceptingOrders: true,
  isOpen: true,
  heroImage: "/uploads/burger-fries-coke-combo.jpg",
};

export function getSettings(): AdminSettings {
  return load(KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(s: AdminSettings) {
  save(KEYS.settings, s);
}
