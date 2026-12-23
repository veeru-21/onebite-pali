"use client";

import { useEffect, useState } from "react";
import {
  getReservations,
  updateReservationStatus,
  type AdminReservation,
  type ReservationStatus,
} from "@/lib/admin-store";
import toast from "react-hot-toast";
import { Users, Phone, Calendar, Clock } from "lucide-react";

const STATUSES: ReservationStatus[] = ["Pending", "Confirmed", "Completed", "Cancelled"];

const STATUS_COLORS: Record<ReservationStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function AdminReservationsPage() {
  const [list, setList] = useState<AdminReservation[]>([]);

  useEffect(() => {
    setList(getReservations());
  }, []);

  const handleStatus = (id: string, status: ReservationStatus) => {
    const updated = updateReservationStatus(id, status);
    setList(updated);
    toast.success(`Reservation → ${status}`);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading font-bold text-2xl text-charcoal">Reservations</h1>
        <p className="text-gray-500 text-sm mt-1">
          Table booking requests from customers
        </p>
      </div>

      {list.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          <p className="text-4xl mb-3">📅</p>
          <p className="font-medium">No reservations yet</p>
          <p className="text-sm mt-1">
            Bookings submitted via the website will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((r) => (
            <div key={r.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <p className="font-heading font-bold text-lg">{r.name}</p>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" /> {r.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {r.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {r.timeSlot}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {r.guests} guests
                    </span>
                  </div>
                  {r.specialRequest && (
                    <p className="text-sm text-gray-400 mt-1 italic">
                      &ldquo;{r.specialRequest}&rdquo;
                    </p>
                  )}
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[r.status]}`}>
                  {r.status}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatus(r.id, s)}
                    disabled={r.status === s}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-colors disabled:opacity-40 ${
                      r.status === s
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
