/**
 * Seed script for One Bite by burger mart
 * Run: node scripts/seed.js   (after setting MONGODB_URI)
 */
const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/onebite";

const menuData = [
  // Burgers
  { name: "Onebite Special Street Burger", price: 58, category: "Burgers", isBestseller: true, description: "Our signature street-style veg burger with special masala." },
  { name: "OB Amazing Street Burger", price: 77, category: "Burgers", description: "Loaded street burger with extra crunch." },
  { name: "Veg Makhani Burger", price: 111, category: "Burgers", description: "Creamy makhani gravy with soft patty." },
  { name: "Cheese Lava Burger", price: 129, category: "Burgers", isBestseller: true, description: "Molten cheese explosion in every bite." },
  { name: "Classic Cheese Lava Burger", price: 149, category: "Burgers", description: "Classic version with extra cheese lava." },
  { name: "OB Paneer Jalapeno Burger", price: 185, category: "Burgers", description: "Spicy paneer and jalapeno delight." },
  { name: "Cheesy Paneer Delight Burger", price: 230, category: "Burgers", description: "Premium paneer burger loaded with cheese." },

  // Pizzas
  { name: "OB Cheese Pizza", price: 104, category: "Pizzas", isBestseller: true, description: "7-inch pan base pure cheese pizza." },
  { name: "Veggie Corn Pizza", price: 149, category: "Pizzas", description: "Sweet corn and fresh veggies." },
  { name: "OB Paneer Peppery Pizza", price: 169, category: "Pizzas", isBestseller: true, description: "Paneer with peppery seasoning." },
  { name: "Cheese Mushroom Pizza", price: 199, category: "Pizzas", description: "Cheese and fresh mushrooms." },
  { name: "Paneer Makhani Pizza", price: 230, category: "Pizzas", description: "Makhani base with paneer toppings." },
  { name: "Exotica Veggie Pizza", price: 249, category: "Pizzas", description: "Exotic veggies on pan base." },
  { name: "Farmhouse Special Pizza", price: 268, category: "Pizzas", description: "Loaded farmhouse special." },

  // Sandwiches & Wraps
  { name: "Veg Grill Sandwich", price: 90, category: "Sandwiches & Wraps", description: "Classic grilled vegetable sandwich." },
  { name: "Veggie Spanish Sandwich", price: 119, category: "Sandwiches & Wraps", isBestseller: true, description: "Spanish-style loaded veggie sandwich." },
  { name: "Paneer Cheese Grill Sandwich", price: 154, category: "Sandwiches & Wraps", description: "Grilled paneer and cheese." },
  { name: "OB Aloo Wrap", price: 127, category: "Sandwiches & Wraps", description: "Spiced aloo wrap." },
  { name: "OB Paneer Wrap", price: 189, category: "Sandwiches & Wraps", description: "Soft paneer wrap." },
  { name: "Cheese Delight Wrap", price: 199, category: "Sandwiches & Wraps", description: "Extra cheesy wrap." },

  // Snacks & Fries
  { name: "Peri Peri French Fries", price: 99, category: "Snacks & Fries", isBestseller: true, description: "Crispy fries with peri peri seasoning." },
  { name: "Crazy Loaded Fries", price: 139, category: "Snacks & Fries", description: "Fries loaded with cheese and toppings." },
  { name: "Paneer Balls", price: 135, category: "Snacks & Fries", description: "Crispy paneer balls." },

  // Garlic Bread
  { name: "Classic Garlic Bread", price: 95, category: "Garlic Bread", description: "Buttery garlic bread." },
  { name: "Cheese Corn Garlic Bread", price: 129, category: "Garlic Bread", description: "Garlic bread topped with cheese and corn." },

  // Maggi & Pasta
  { name: "OB Plain Masala Maggi", price: 84, category: "Maggi & Pasta", description: "Classic masala maggi." },
  { name: "Cheese Corn Maggi", price: 115, category: "Maggi & Pasta", description: "Maggi with cheese and corn." },
  { name: "Red Sauce Pasta", price: 127, category: "Maggi & Pasta", description: "Pasta in tangy red sauce." },
  { name: "OB Spicy Cheese Pasta", price: 190, category: "Maggi & Pasta", isBestseller: true, description: "Spicy cheese pasta specialty." },

  // Shakes & Mocktails
  { name: "Virgin Mojito / Iced Tea", price: 89, category: "Shakes & Mocktails", description: "Refreshing virgin mojito or iced tea." },
  { name: "Cold Coffee", price: 99, category: "Shakes & Mocktails", isBestseller: true, description: "Chilled creamy cold coffee." },
  { name: "Strawberry / Mango Shake", price: 110, category: "Shakes & Mocktails", description: "Fresh fruit shake." },
  { name: "Oreo Crumble Shake", price: 120, category: "Shakes & Mocktails", description: "Oreo cookie crumble shake." },

  // Desserts
  { name: "Choco Lava Cake", price: 89, category: "Desserts", isBestseller: true, description: "Warm chocolate lava cake." },
  { name: "Choco Lava with Vanilla Ice Cream", price: 99, category: "Desserts", description: "Lava cake served with vanilla ice cream." },
  { name: "Mix Fruit Cream", price: 110, category: "Desserts", description: "Fresh mixed fruit cream." },

  // Combos
  { name: "Burger + Fries + Coke Combo", price: 189, category: "Combos", description: "Value combo with burger, fries and soft drink." },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    // Dynamic models (simple for seed)
    const MenuItem = mongoose.models.MenuItem || mongoose.model("MenuItem", new mongoose.Schema({
      name: String, slug: String, description: String, price: Number,
      category: String, image: String, isBestseller: Boolean, inStock: Boolean, isVeg: Boolean
    }, { timestamps: true }));

    const Coupon = mongoose.models.Coupon || mongoose.model("Coupon", new mongoose.Schema({
      code: String, type: String, value: Number, minOrder: Number, maxDiscount: Number, isActive: Boolean
    }, { timestamps: true }));

    const StoreSettings = mongoose.models.StoreSettings || mongoose.model("StoreSettings", new mongoose.Schema({
      brandName: String, tagline: String, address: String, phone: String, whatsapp: String,
      hours: String, rating: Number, reviewCount: Number, avgCostForTwo: String,
      isOpen: Boolean, acceptingOrders: Boolean, announcement: String, deliveryCharge: Number,
      heroImage: String, facilities: [String], socialLinks: Object
    }, { timestamps: true }));

    // Clear existing
    await MenuItem.deleteMany({});
    await Coupon.deleteMany({});
    await StoreSettings.deleteMany({});

    // Insert menu
    const items = menuData.map((item) => ({
      ...item,
      slug: slugify(item.name),
      image: `/placeholders/${slugify(item.name)}.jpg`,
      inStock: true,
      isVeg: true,
    }));
    await MenuItem.insertMany(items);
    console.log(`Seeded ${items.length} menu items`);

    // Coupons
    await Coupon.create([
      { code: "ONEBITE10", type: "percentage", value: 10, minOrder: 199, maxDiscount: 50, isActive: true },
      { code: "WELCOME50", type: "flat", value: 50, minOrder: 299, isActive: true },
      { code: "FREE LAVA", type: "flat", value: 89, minOrder: 499, isActive: true },
    ]);
    console.log("Seeded coupons");

    // Settings
    await StoreSettings.create({
      brandName: "One Bite by burger mart",
      tagline: "100% Pure Veg Burgers, Pan Pizzas, Shakes & More in Pali",
      address: "152, Bapu Nagar Vistar, College Rd, near Shivaji Circle, Bapu Nagar Extension, Pali, Rajasthan 306401",
      phone: "+91 91168 80598",
      whatsapp: "+919116880598",
      hours: "Monday – Sunday, 11:00 AM – 11:00 PM",
      rating: 4.2,
      reviewCount: 736,
      avgCostForTwo: "₹200–₹400",
      isOpen: true,
      acceptingOrders: true,
      announcement: "Free Choco Lava Cake on orders above ₹499!",
      deliveryCharge: 30,
      heroImage: "/placeholders/hero.jpg",
      facilities: [
        "100% Pure Veg", "Air-Conditioned Seating", "Free Parking",
        "Dine-in", "Takeaway", "Home Delivery", "Table Reservations", "UPI/Card Accepted"
      ],
      socialLinks: {
        instagram: "https://www.instagram.com/onebitepali_burgermart/",
        zomato: "https://www.zomato.com/pali/onebite-pali-locality/order",
        swiggy: "https://www.swiggy.com/city/pali/one-bite-bapu-nagar-bapu-nagar-extension-rest347516"
      }
    });
    console.log("Seeded store settings");

    console.log("\n✅ Seed completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
