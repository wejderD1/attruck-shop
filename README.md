## https://wejderd1.github.io/attruck-shop/

# ATTruck.eu — E-Commerce Platform (Portfolio Edition)

Full-stack e-commerce web application for **commercial truck (TIR), delivery van (BUS) spare parts, and automotive chemistry**.

Originally built in production with **Nuxt 3 + Express.js + MongoDB + Redis + external B2B supplier & Przelewy24 integrations**, this repository has been refactored into a **100% self-contained, offline-ready portfolio edition** powered by local JSON data stores (`server/src/data/json/`), local vector/image assets, and simulated checkout/payment flows—so reviewers and recruiters can run the full application locally in two commands without external databases, API keys, or internet dependencies.

---

## Tech Stack

- **Frontend (`storefront/`):** Nuxt 3, Vue 3 (Composition API), Pinia (+ `pinia-plugin-persistedstate`), Tailwind CSS v4, Nuxt UI, Swiper, FontAwesome / Lucide icons.
- **Backend (`server/`):** Node.js, Express 5, JWT (`HttpOnly` cookies + `Bearer` fallback), `bcrypt`, `joi` validation, `helmet`, `cors`, `compression`, `winston`.
- **Storage (Offline Demo):** File-backed JSON collections (`users.json`, `products.json`, `groups.json`, `carts.json`, `orders.json`, `transactions.json`) via [`server/src/utils/jsonDb.js`](server/src/utils/jsonDb.js).

---

## Key Features

- **Multi-mode Parts Search:** Search by product group, OE / OEM cross-reference number, supplier SKU code, or keyword.
- **OE Cross-Reference ("Zamienniki"):** Product detail pages resolve compatible replacement parts sharing OE numbers.
- **Catalog Filtering & Sorting:** Client-side filtering by price range, brand/manufacturer, stock availability, and sorting.
- **Authentication & Demo Login:** JWT cookie-based auth with registration, profile updates, and a **1-click Demo Login** on `/user/userSignIn`.
- **Persistent Cart & Checkout:** Add/remove/increment/decrement cart items, choose delivery method (`Odbiór osobisty`, `InPost Paczkomat` with offline demo locker picker, `Kurier`), and complete orders via simulated `Przelewy24`, `BLIK`, or `Płatność przy odbiorze (COD)`.

---

## Demo Account

On the login page (`/user/userSignIn`), you can click **"Zaloguj jednym kliknięciem (Konto Demo)"** or enter:

- **Email:** `demo@attruck.eu`
- **Password:** `Demo1234!`

*(New registrations are automatically confirmed in demo mode.)*

---

## Quick Start

### Prerequisites
- Node.js `>= 20` and `npm`

### 1. Install dependencies
```bash
npm run install:all
```

*(Optional)* Copy `.env.example` to `.env` in `server/` and `storefront/` if you want to customize ports or secrets. Sensible defaults (`PORT=5000` for API, `http://localhost:3000` for Nuxt) are already built in.

### 2. Run both backend and frontend
From the repository root:
```bash
npm run dev
```

Or run them in separate terminals:
```bash
# Terminal 1 — Express JSON API (http://localhost:5000)
cd server && npm run dev

# Terminal 2 — Nuxt 3 Storefront (http://localhost:3000)
cd storefront && npm run dev:only
```

Open **http://localhost:3000** in your browser.

---

## Project Structure

```text
attruck/
├── package.json              # Root scripts (install:all, dev, build)
├── server/                   # Express 5 REST API
│   ├── server.js
│   ├── .env.example
│   └── src/
│       ├── app.js
│       ├── config/env.js
│       ├── controllers/      # auth, user, cart, order, payment
│       ├── data/json/        # JSON DB (products, groups, users, carts, orders, transactions)
│       ├── middleware/       # JWT auth + Joi validation
│       ├── routes/           # /api/auth, /api/user, /api/cart, /api/local, /api/martex, /api/orders, /api/payments
│       └── utils/            # jsonDb.js, logger.js, price.js
└── storefront/               # Nuxt 3 frontend
    ├── nuxt.config.js
    ├── .env.example
    ├── assets/img/           # Banners, placeholders, brand & supplier SVGs
    ├── components/
    ├── composables/
    ├── pages/
    ├── public/images/products/
    └── stores/               # Pinia stores (product, cart, order, user)
```
