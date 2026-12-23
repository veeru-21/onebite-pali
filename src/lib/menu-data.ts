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

export interface MenuItemData {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  isBestseller: boolean;
  inStock: boolean;
  isVeg: boolean;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

const ITEM_IMAGES: Record<string, string> = {
  // Burgers
  "Onebite Special Street Burger": "/uploads/special-street-burger.jpg",
  "OB Amazing Street Burger": "/uploads/amazing-street-burger.jpg",
  "Veg Makhani Burger": "/uploads/veg-makhani-burger.jpg",
  "Cheese Lava Burger": "/uploads/cheese-lava-burger.jpg",
  "Classic Cheese Lava Burger": "/uploads/classic-cheese-lava-burger.jpg",
  "OB Paneer Jalapeno Burger": "/uploads/paneer-jalapeno-burger.jpg",
  "Cheesy Paneer Delight Burger": "/uploads/cheesy-paneer-delight-burger.jpg",

  // Pizzas
  "OB Cheese Pizza": "/uploads/ob-cheese-pizza.jpg",
  "Veggie Corn Pizza": "/uploads/veggie-corn-pizza.jpg",
  "OB Paneer Peppery Pizza": "/uploads/ob-paneer-peppery-pizza.jpg",
  "Cheese Mushroom Pizza": "/uploads/cheese-mushroom-pizza.jpg",
  "Paneer Makhani Pizza": "/uploads/paneer-makhani-pizza.jpg",
  "Exotica Veggie Pizza": "/uploads/exotica-veggie-pizza.jpg",
  "Farmhouse Special Pizza": "/uploads/farmhouse-special-pizza.jpg",

  // Sandwiches & Wraps
  "Veg Grill Sandwich": "/uploads/veg-grill-sandwich.jpg",
  "Veggie Spanish Sandwich": "/uploads/veggie-spanish-sandwich.jpg",
  "Paneer Cheese Grill Sandwich": "/uploads/paneer-cheese-grill-sandwich.jpg",
  "OB Aloo Wrap": "/uploads/ob-aloo-wrap.jpg",
  "OB Paneer Wrap": "/uploads/ob-paneer-wrap.jpg",
  "Cheese Delight Wrap": "/uploads/cheese-delight-wrap.jpg",

  // Snacks & Fries
  "Peri Peri French Fries": "/uploads/peri-peri-french-fries.jpg",
  "Crazy Loaded Fries": "/uploads/crazy-loaded-fries.jpg",
  "Paneer Balls": "/uploads/paneer-balls.jpg",

  // Garlic Bread
  "Classic Garlic Bread": "/uploads/classic-garlic-bread.jpg",
  "Cheese Corn Garlic Bread": "/uploads/cheese-corn-garlic-bread.jpg",

  // Maggi & Pasta
  "OB Plain Masala Maggi": "/uploads/ob-plain-masala-maggi.jpg",
  "Cheese Corn Maggi": "/uploads/cheese-corn-maggi.jpg",
  "Red Sauce Pasta": "/uploads/red-sauce-pasta.jpg",
  "OB Spicy Cheese Pasta": "/uploads/ob-spicy-cheese-pasta.jpg",

  // Shakes & Mocktails
  "Virgin Mojito / Iced Tea": "/uploads/virgin-mojito-iced-tea.jpg",
  "Cold Coffee": "/uploads/cold-coffee.jpg",
  "Strawberry / Mango Shake": "/uploads/strawberry-mango-shake.jpg",
  "Oreo Crumble Shake": "/uploads/oreo-crumble-shake.jpg",

  // Desserts
  "Choco Lava Cake": "/uploads/choco-lava-cake.jpg",
  "Choco Lava with Vanilla Ice Cream": "/uploads/choco-lava-with-vanilla-ice-cream.jpg",
  "Mix Fruit Cream": "/uploads/mix-fruit-cream.jpg",

  // Combos
  "Burger + Fries + Coke Combo": "/uploads/burger-fries-coke-combo.jpg",
};

const rawMenu = [
  // Burgers
  { name: "Onebite Special Street Burger", price: 58, category: "Burgers" as MenuCategory, isBestseller: true, description: "Our signature street-style veg burger with special masala." },
  { name: "OB Amazing Street Burger", price: 77, category: "Burgers" as MenuCategory, description: "Loaded street burger with extra crunch." },
  { name: "Veg Makhani Burger", price: 111, category: "Burgers" as MenuCategory, description: "Creamy makhani gravy with soft patty." },
  { name: "Cheese Lava Burger", price: 129, category: "Burgers" as MenuCategory, isBestseller: true, description: "Molten cheese explosion in every bite." },
  { name: "Classic Cheese Lava Burger", price: 149, category: "Burgers" as MenuCategory, description: "Classic version with extra cheese lava." },
  { name: "OB Paneer Jalapeno Burger", price: 185, category: "Burgers" as MenuCategory, description: "Spicy paneer and jalapeno delight." },
  { name: "Cheesy Paneer Delight Burger", price: 230, category: "Burgers" as MenuCategory, description: "Premium paneer burger loaded with cheese." },

  // Pizzas
  { name: "OB Cheese Pizza", price: 104, category: "Pizzas" as MenuCategory, isBestseller: true, description: "7-inch pan base pure cheese pizza." },
  { name: "Veggie Corn Pizza", price: 149, category: "Pizzas" as MenuCategory, description: "Sweet corn and fresh veggies." },
  { name: "OB Paneer Peppery Pizza", price: 169, category: "Pizzas" as MenuCategory, isBestseller: true, description: "Paneer with peppery seasoning." },
  { name: "Cheese Mushroom Pizza", price: 199, category: "Pizzas" as MenuCategory, description: "Cheese and fresh mushrooms." },
  { name: "Paneer Makhani Pizza", price: 230, category: "Pizzas" as MenuCategory, description: "Makhani base with paneer toppings." },
  { name: "Exotica Veggie Pizza", price: 249, category: "Pizzas" as MenuCategory, description: "Exotic veggies on pan base." },
  { name: "Farmhouse Special Pizza", price: 268, category: "Pizzas" as MenuCategory, description: "Loaded farmhouse special." },

  // Sandwiches & Wraps
  { name: "Veg Grill Sandwich", price: 90, category: "Sandwiches & Wraps" as MenuCategory, description: "Classic grilled vegetable sandwich." },
  { name: "Veggie Spanish Sandwich", price: 119, category: "Sandwiches & Wraps" as MenuCategory, isBestseller: true, description: "Spanish-style loaded veggie sandwich." },
  { name: "Paneer Cheese Grill Sandwich", price: 154, category: "Sandwiches & Wraps" as MenuCategory, description: "Grilled paneer and cheese." },
  { name: "OB Aloo Wrap", price: 127, category: "Sandwiches & Wraps" as MenuCategory, description: "Spiced aloo wrap." },
  { name: "OB Paneer Wrap", price: 189, category: "Sandwiches & Wraps" as MenuCategory, description: "Soft paneer wrap." },
  { name: "Cheese Delight Wrap", price: 199, category: "Sandwiches & Wraps" as MenuCategory, description: "Extra cheesy wrap." },

  // Snacks & Fries
  { name: "Peri Peri French Fries", price: 99, category: "Snacks & Fries" as MenuCategory, isBestseller: true, description: "Crispy fries with peri peri seasoning." },
  { name: "Crazy Loaded Fries", price: 139, category: "Snacks & Fries" as MenuCategory, description: "Fries loaded with cheese and toppings." },
  { name: "Paneer Balls", price: 135, category: "Snacks & Fries" as MenuCategory, description: "Crispy paneer balls." },

  // Garlic Bread
  { name: "Classic Garlic Bread", price: 95, category: "Garlic Bread" as MenuCategory, description: "Buttery garlic bread." },
  { name: "Cheese Corn Garlic Bread", price: 129, category: "Garlic Bread" as MenuCategory, description: "Garlic bread topped with cheese and corn." },

  // Maggi & Pasta
  { name: "OB Plain Masala Maggi", price: 84, category: "Maggi & Pasta" as MenuCategory, description: "Classic masala maggi." },
  { name: "Cheese Corn Maggi", price: 115, category: "Maggi & Pasta" as MenuCategory, description: "Maggi with cheese and corn." },
  { name: "Red Sauce Pasta", price: 127, category: "Maggi & Pasta" as MenuCategory, description: "Pasta in tangy red sauce." },
  { name: "OB Spicy Cheese Pasta", price: 190, category: "Maggi & Pasta" as MenuCategory, isBestseller: true, description: "Spicy cheese pasta specialty." },

  // Shakes & Mocktails
  { name: "Virgin Mojito / Iced Tea", price: 89, category: "Shakes & Mocktails" as MenuCategory, description: "Refreshing virgin mojito or iced tea." },
  { name: "Cold Coffee", price: 99, category: "Shakes & Mocktails" as MenuCategory, isBestseller: true, description: "Chilled creamy cold coffee." },
  { name: "Strawberry / Mango Shake", price: 110, category: "Shakes & Mocktails" as MenuCategory, description: "Fresh fruit shake." },
  { name: "Oreo Crumble Shake", price: 120, category: "Shakes & Mocktails" as MenuCategory, description: "Oreo cookie crumble shake." },

  // Desserts
  { name: "Choco Lava Cake", price: 89, category: "Desserts" as MenuCategory, isBestseller: true, description: "Warm chocolate lava cake." },
  { name: "Choco Lava with Vanilla Ice Cream", price: 99, category: "Desserts" as MenuCategory, description: "Lava cake served with vanilla ice cream." },
  { name: "Mix Fruit Cream", price: 110, category: "Desserts" as MenuCategory, description: "Fresh mixed fruit cream." },

  // Combos
  { name: "Burger + Fries + Coke Combo", price: 189, category: "Combos" as MenuCategory, description: "Value combo with burger, fries and soft drink." },
];

export const MENU_ITEMS: MenuItemData[] = rawMenu.map((item, idx) => ({
  id: `item-${idx + 1}`,
  name: item.name,
  slug: slugify(item.name),
  description: item.description,
  price: item.price,
  category: item.category,
  image: ITEM_IMAGES[item.name] || "",
  isBestseller: item.isBestseller || false,
  inStock: true,
  isVeg: true,
}));

export const CATEGORIES: (MenuCategory | "All")[] = [
  "All",
  "Burgers",
  "Pizzas",
  "Sandwiches & Wraps",
  "Snacks & Fries",
  "Garlic Bread",
  "Maggi & Pasta",
  "Shakes & Mocktails",
  "Combos",
  "Desserts",
];

export const BESTSELLERS = MENU_ITEMS.filter((i) => i.isBestseller);

export const STORE_INFO = {
  brandName: "One Bite by burger mart",
  tagline: "100% Pure Veg Burgers, Pan Pizzas, Shakes & More in Pali",
  address: "152, Bapu Nagar Vistar, College Rd, near Shivaji Circle, Bapu Nagar Extension, Pali, Rajasthan 306401",
  phone: "+91 91168 80598",
  whatsapp: "919116880598",
  hours: "Monday – Sunday, 11:00 AM – 11:00 PM",
  rating: 4.2,
  reviewCount: 736,
  avgCostForTwo: "₹200–₹400",
  announcement: "Free Choco Lava Cake on orders above ₹499!",
  deliveryCharge: 30,
  facilities: [
    "100% Pure Veg",
    "Air-Conditioned Seating",
    "Free Parking",
    "Dine-in",
    "Takeaway",
    "Home Delivery",
    "Table Reservations",
    "UPI/Card Accepted",
  ],
   socialLinks: {
    instagram: "https://www.instagram.com/onebitepali_burgermart/",
    zomato: "https://www.zomato.com/pali/onebite-pali-locality/order",
    swiggy: "https://www.swiggy.com/city/pali/one-bite-bapu-nagar-bapu-nagar-extension-rest347516",
  },

  reviews: [
    { name: "Rahul S.", text: "Cheese Pizza is amazing! Best in Pali. Soft base and perfect cheese pull.", rating: 5 },
    { name: "Priya M.", text: "Street Burger and Spanish Sandwich are must-try. Great value for money.", rating: 5 },
    { name: "Amit K.", text: "Choco Lava Cake is pure heaven. Ordered thrice this week!", rating: 5 },
    { name: "Sneha R.", text: "Clean place, pure veg, fast service. Peri Peri Fries are addictive.", rating: 4 },
  ],
};