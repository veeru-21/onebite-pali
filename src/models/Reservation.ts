import mongoose, { Schema, Document, Model } from "mongoose";

export type ReservationStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface IReservation extends Document {
  name: string;
  phone: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  guests: number;
  specialRequest?: string;
  status: ReservationStatus;
  createdAt: Date;
  updatedAt: Date;
}

const ReservationSchema = new Schema<IReservation>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    guests: { type: Number, required: true, min: 1, max: 20 },
    specialRequest: { type: String },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

ReservationSchema.index({ date: 1, status: 1 });

const Reservation: Model<IReservation> =
  mongoose.models.Reservation ||
  mongoose.model<IReservation>("Reservation", ReservationSchema);

export default Reservation;
