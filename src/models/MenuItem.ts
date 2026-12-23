import mongoose, { Schema, Document, Model } from "mongoose";

export type MenuCategory =
  | "Burgers"
  | "Pizzas"
  | "Sandwiches & Wraps"
  | "Snacks & Fries"
  | "Garlic Bread"
  | "Maggi & Pasta"
  | "Shakes & Mocktails"
  | "Combos"
  | "Desserts";

export interface IMenuItem extends Document {
  name: string;
  slug: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  isBestseller: boolean;
  inStock: boolean;
  isVeg: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MenuItemSchema = new Schema<IMenuItem>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: [
        "Burgers",
        "Pizzas",
        "Sandwiches & Wraps",
        "Snacks & Fries",
        "Garlic Bread",
        "Maggi & Pasta",
        "Shakes & Mocktails",
        "Combos",
        "Desserts",
      ],
    },
    image: {
      type: String,
      default: "/placeholders/food.jpg",
    },
    isBestseller: { type: Boolean, default: false },
    inStock: { type: Boolean, default: true },
    isVeg: { type: Boolean, default: true },
  },
  { timestamps: true }
);

MenuItemSchema.index({ category: 1, isBestseller: -1 });
MenuItemSchema.index({ name: "text", description: "text" });

const MenuItem: Model<IMenuItem> =
  mongoose.models.MenuItem || mongoose.model<IMenuItem>("MenuItem", MenuItemSchema);

export default MenuItem;
