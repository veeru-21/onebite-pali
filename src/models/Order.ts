import mongoose, { Schema, Document, Model } from "mongoose";

export type OrderStatus = "New" | "Preparing" | "Ready" | "Out for Delivery" | "Completed" | "Cancelled";
export type OrderMode = "DineIn" | "Takeaway" | "Delivery";

export interface IOrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
  image?: string;
}

export interface IOrder extends Document {
  orderId: string;
  items: IOrderItem[];
  customer: {
    name: string;
    phone: string;
    address?: string;
  };
  mode: OrderMode;
  tableNumber?: string;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  couponCode?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema(
  {
    menuItemId: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    notes: { type: String },
    image: { type: String },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderId: { type: String, required: true, unique: true },
    items: [OrderItemSchema],
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String },
    },
    mode: {
      type: String,
      enum: ["DineIn", "Takeaway", "Delivery"],
      required: true,
    },
    tableNumber: { type: String },
    status: {
      type: String,
      enum: ["New", "Preparing", "Ready", "Out for Delivery", "Completed", "Cancelled"],
      default: "New",
    },
    subtotal: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    deliveryCharge: { type: Number, default: 0 },
    total: { type: Number, required: true },
    couponCode: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

OrderSchema.index({ status: 1, createdAt: -1 });
OrderSchema.index({ orderId: 1 });

const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
