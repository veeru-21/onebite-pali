"use client";

import { useState } from "react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { useCart } from "@/context/CartContext";
import { STORE_INFO } from "@/lib/menu-data";
import toast from "react-hot-toast";
import { MapPin, Phone, Clock, Users, Calendar } from "lucide-react";
import Link from "next/link";
import { getReservations, saveReservations } from "@/lib/admin-store";

const TIME_SLOTS = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM",
];

export default function ReservationPage() {
  const { itemCount, toggleCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [guests, setGuests] = useState(2);
  const [specialRequest, setSpecialRequest] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date || !timeSlot) {
      toast.error("Please fill all required fields");
      return;
    }
    setLoading(true);
    // Save to admin store
    const existing = getReservations();
    const reservation = {
      id: `res-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      guests,
      specialRequest: specialRequest.trim() || undefined,
      status: "Pending" as const,
      createdAt: new Date().toISOString(),
    };
    saveReservations([reservation, ...existing]);
    await new Promise((r) => setTimeout(r, 500));
    setSubmitted(true);
    toast.success("Reservation request submitted!");
    setLoading(false);
  };

  if (submitted) {
    return (
      <>
        <Header cartCount={itemCount} onCartClick={() => toggleCart(true)} />
        <main className="pt-28 pb-16 min-h-screen flex items-center justify-center bg-offwhite">
          <div className="card p-8 max-w-md text-center mx-4">
            <div className="text-5xl mb-4">🎉</div>
            <h1 className="font-heading font-bold text-xl mb-2">Request Received!</h1>
            <p className="text-gray-500 text-sm mb-6">
              We&apos;ll confirm your table reservation shortly via WhatsApp/call.
            </p>
            <div className="flex flex-col gap-3">
              <a href={`tel:${STORE_INFO.phone}`} className="btn-primary">
                Call to Confirm
              </a>
              <Link href="/" className="text-sm text-gray-500 hover:text-flame">
                Back to Home
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header cartCount={itemCount} onCartClick={() => toggleCart(true)} />
      <main className="pt-24 pb-16 min-h-screen bg-offwhite">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-charcoal mb-2">
            Book a Table
          </h1>
          <p className="text-gray-500 mb-8">
            Reserve your spot at One Bite · Near Shivaji Circle, Pali
          </p>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Form */}
            <form onSubmit={handleSubmit} className="md:col-span-3 card p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Phone *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                    placeholder="10-digit number"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 block mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Date *
                  </label>
                  <input
                    type="date"
                    value={date}
                    min={today}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Time Slot *
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                  >
                    <option value="">Select time</option>
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-600 block mb-1 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> Number of Guests *
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600 block mb-1">Special Request</label>
                <textarea
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  rows={2}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-flame/30 focus:border-flame"
                  placeholder="e.g. Birthday setup, window seat, high chair"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Request Reservation"}
              </button>
            </form>

            {/* Info + Map */}
            <div className="md:col-span-2 space-y-4">
              <div className="card p-5 space-y-3 text-sm">
                <h3 className="font-heading font-semibold text-base">Cafe Info</h3>
                <div className="flex items-start gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 mt-0.5 text-flame shrink-0" />
                  <span>{STORE_INFO.address}</span>
                </div>
                <a href={`tel:${STORE_INFO.phone}`} className="flex items-center gap-2 text-gray-600 hover:text-flame">
                  <Phone className="w-4 h-4 text-flame" />
                  {STORE_INFO.phone}
                </a>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4 text-flame" />
                  {STORE_INFO.hours}
                </div>
              </div>

              {/* Google Maps embed */}
              <div className="card overflow-hidden">
                <iframe
                  title="One Bite location"
                  src="https://maps.google.com/maps?q=Shivaji+Circle+College+Road+Pali+Rajasthan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-56 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {STORE_INFO.facilities.slice(0, 6).map((f) => (
                  <span key={f} className="text-xs bg-white border border-gray-200 px-2.5 py-1 rounded-full text-gray-600">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg md:hidden z-40">
        <div className="flex justify-around py-2">
          <Link href="/" className="flex flex-col items-center text-xs text-gray-500 py-1">
            <span className="text-lg">🏠</span> Home
          </Link>
          <Link href="/menu" className="flex flex-col items-center text-xs text-gray-500 py-1">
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
          <Link href="/reservation" className="flex flex-col items-center text-xs text-flame font-medium py-1">
            <span className="text-lg">📅</span> Book
          </Link>
        </div>
      </nav>
      <div className="h-16 md:hidden" />
    </>
  );
}
