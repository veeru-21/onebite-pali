import mongoose, { Schema, Document, Model } from "mongoose";

export interface IStoreSettings extends Document {
  brandName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  rating: number;
  reviewCount: number;
  avgCostForTwo: string;
  isOpen: boolean;
  acceptingOrders: boolean;
  announcement: string;
  deliveryCharge: number;
  heroImage: string;
  facilities: string[];
  socialLinks: {
    instagram: string;
    zomato: string;
    swiggy: string;
  };
  updatedAt: Date;
}

const StoreSettingsSchema = new Schema<IStoreSettings>(
  {
    brandName: { type: String, default: "One Bite by burger mart" },
    tagline: {
      type: String,
      default: "100% Pure Veg Burgers, Pan Pizzas, Shakes & More in Pali",
    },
    address: {
      type: String,
      default:
        "152, Bapu Nagar Vistar, College Rd, near Shivaji Circle, Bapu Nagar Extension, Pali, Rajasthan 306401",
    },
    phone: { type: String, default: "+91 91168 80598" },
    whatsapp: { type: String, default: "+919116880598" },
    hours: { type: String, default: "Monday – Sunday, 11:00 AM – 11:00 PM" },
    rating: { type: Number, default: 4.2 },
    reviewCount: { type: Number, default: 736 },
    avgCostForTwo: { type: String, default: "₹200–₹400" },
    isOpen: { type: Boolean, default: true },
    acceptingOrders: { type: Boolean, default: true },
    announcement: {
      type: String,
      default: "Free Choco Lava Cake on orders above ₹499!",
    },
    deliveryCharge: { type: Number, default: 30 },
    heroImage: { type: String, default: "/placeholders/hero.jpg" },
    facilities: {
      type: [String],
      default: [
        "100% Pure Veg",
        "Air-Conditioned Seating",
        "Free Parking",
        "Dine-in",
        "Takeaway",
        "Home Delivery",
        "Table Reservations",
        "UPI/Card Accepted",
      ],
    },
    socialLinks: {
      instagram: {
        type: String,
        default: "https://www.instagram.com/onebitepali_burgermart/",
      },
      zomato: {
        type: String,
        default: "https://www.zomato.com/pali/onebite-pali-locality/order",
      },
      swiggy: {
        type: String,
        default:
          "https://www.swiggy.com/city/pali/one-bite-bapu-nagar-bapu-nagar-extension-rest347516",
      },
    },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

const StoreSettings: Model<IStoreSettings> =
  mongoose.models.StoreSettings ||
  mongoose.model<IStoreSettings>("StoreSettings", StoreSettingsSchema);

export default StoreSettings;
