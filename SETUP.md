# One Bite – Local Setup Guide

## Option A: From the ZIP (recommended)

1. Download `onebite-app.zip`
2. Unzip it:
   ```bash
   unzip onebite-app.zip
   cd onebite-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy env file:
   ```bash
   cp .env.example .env.local
   ```
5. Start the app:
   ```bash
   npm run dev
   ```
6. Open:
   - Website: http://localhost:3000
   - Admin:   http://localhost:3000/admin/login
   - Password: `onebite@2024`

---

## Option B: Manual recreate (if you prefer)

```bash
npx create-next-app@14 onebite-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
cd onebite-app
npm install mongoose next-auth bcryptjs zod react-hot-toast lucide-react clsx tailwind-merge date-fns uuid
```

Then copy all files from the zip into the project, overwriting defaults.

---

## What works out of the box (no MongoDB required)

- Full customer site (Home, Menu, Cart, Checkout, Reservations)
- Full Admin CMS (orders, menu CRUD + image upload, coupons, gallery, settings)
- Data is stored in browser localStorage (perfect for demo / local use)
- Orders & reservations from the public site appear in Admin automatically

## Optional: MongoDB (for production)

1. Create a free cluster at https://cloud.mongodb.com
2. Put the connection string in `.env.local`:
   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/onebite
   ```
3. Run seed (when API routes are wired):
   ```bash
   npm run seed
   ```

## Admin password

Default: `onebite@2024`  
Change it in `src/lib/admin-auth.ts` or set `NEXT_PUBLIC_ADMIN_PASSWORD` in `.env.local`.

## Tech stack

- Next.js 14 (App Router)
- TypeScript + Tailwind CSS
- Client-side cart + admin store (localStorage)
- Mongoose models ready for MongoDB
