# One Bite by burger mart – Full-Stack Restaurant Web App

**100% Pure Veg Burgers, Pan Pizzas, Shakes & More in Pali, Rajasthan**

Production-ready Next.js 14 (App Router) + MongoDB + Mongoose application with customer-facing ordering, table reservations, and a complete Admin CMS for zero-code daily management.

---

## Quick Start

### 1. Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas free tier)

### 2. Install
```bash
cd onebite-app
npm install
cp .env.example .env.local
# Edit .env.local with your MONGODB_URI and secrets
```

### 3. Seed the database
```bash
node scripts/seed.js
```
This loads the complete Pali menu, coupons (ONEBITE10, WELCOME50), and store settings.

### 4. Run
```bash
npm run dev
```
Open http://localhost:3000

**Admin Panel:** http://localhost:3000/admin  
Default credentials (from .env): admin@onebite.local / onebite@2024

---

## Features

### Customer Facing
- Home – Hero with live Open/Closed (IST), Bestsellers, Gallery, Reviews
- Interactive Menu – Category pills, search, bestseller filter, price sort, +/- steppers
- Cart & Checkout – Slide-over drawer, Dine-In / Takeaway / Delivery modes, promo codes, GST breakdown
- Table Reservation – Form + Google Maps embed for Shivaji Circle location
- Order Confirmation – Order ID + WhatsApp share

### Admin CMS (/admin)
- Dashboard overview (today’s orders, revenue, pending reservations)
- Live Order Manager (status pipeline: New → Preparing → Ready → Completed)
- Menu CRUD + direct image upload (local /uploads or Cloudinary)
- Bestseller / In-Stock toggles
- Hero banner & Gallery manager
- Promo code manager
- Reservation manager
- Store settings (open/closed, delivery charge, announcement bar)

---

## Tech Stack
| Layer        | Choice                          |
|--------------|---------------------------------|
| Framework    | Next.js 14 App Router           |
| Styling      | Tailwind CSS + custom brand tokens |
| Database     | MongoDB + Mongoose              |
| Auth         | NextAuth.js (Credentials)       |
| Uploads      | Local disk + optional Cloudinary|
| Icons        | Lucide React                    |
| Notifications| react-hot-toast                 |

---

## Brand Design Tokens
- Flame Orange #FF5722
- Cheese Gold #FFB703
- Charcoal #18181B
- Off-White #FAFAFA
- Veg Green #22C55E

Typography: Poppins (headings) + Inter (body)

---

## Folder Structure
```
src/
├── app/                  # Routes (public + /admin + /api)
├── components/           # UI, home, menu, cart, admin, shared
├── lib/                  # db, auth, utils, cloudinary
├── models/               # Mongoose models
scripts/seed.js           # One-command seed with full Pali menu
public/uploads/           # Local image storage
```

---

## Environment Variables
See .env.example. Critical ones:
- MONGODB_URI
- NEXTAUTH_SECRET
- ADMIN_EMAIL / ADMIN_PASSWORD
- Optional Cloudinary keys for production image CDN

---

## Image Upload Pipeline
- Client: compress + validate (JPG/PNG/WebP, max 5 MB)
- API /api/upload → saves to public/uploads (dev) or Cloudinary (prod)
- Instant preview in Admin Menu & Gallery managers

---

## Live Open/Closed Logic
Uses Asia/Kolkata (IST). Open 11:00 AM – 11:00 PM every day.  
Badge updates dynamically on the frontend.

---

## Seeded Menu Categories
Burgers · Pizzas · Sandwiches & Wraps · Snacks & Fries · Garlic Bread · Maggi & Pasta · Shakes & Mocktails · Combos · Desserts

All items are 100% Pure Veg with green badge.

---

## Deployment Notes
1. Push to GitHub
2. Deploy on Vercel / Railway / Render
3. Set environment variables
4. Use MongoDB Atlas
5. Optionally enable Cloudinary for image CDN
6. Run seed once after first deploy

---

## Contact (Hardcoded Defaults – editable in Admin)
- Phone / WhatsApp: +91 91168 80598
- Address: 152, Bapu Nagar Vistar, College Rd, near Shivaji Circle, Bapu Nagar Extension, Pali, Rajasthan 306401
- Instagram / Zomato / Swiggy links included

---

Built with ❤️ for the Pali food lovers.
