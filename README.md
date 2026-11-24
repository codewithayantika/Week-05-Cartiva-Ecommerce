# Cartiva — Premium E-commerce Frontend

Cartiva is a responsive, multi-category e-commerce storefront built with React, Vite and React Router. Its visual identity uses sage, ivory, deep green, antique gold and mocha for a calm premium look.

## Features
- Responsive homepage with branded hero, category collections and featured products
- 20 sample products across fashion, electronics, home & living, beauty, accessories, footwear, grocery, sports, books and toys
- Shop page with category filters, search, sorting and pagination
- Product detail pages with quantity selector and add-to-bag action
- Shopping cart with quantity controls, remove action, subtotal, delivery and total
- Wishlist with persistent saved products
- Cart and wishlist saved in browser localStorage
- Checkout form with delivery details and demo order confirmation
- Account sign-in / sign-up interface (demo only)
- Newsletter sign-up interaction (front-end demo)
- Mobile navigation and responsive layouts

## Run locally
You need Node.js installed.

1. Extract the ZIP file.
2. Open the **Cartiva-Ecommerce-React** folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm.cmd install
npm.cmd run dev
```

If you use macOS/Linux, use `npm install` and `npm run dev`.

5. Open the local URL shown in the terminal, usually `http://localhost:5173`.

Keep the terminal running while you use the site.

## Build for production
```bash
npm.cmd run build
```

## Project structure
```text
Cartiva-Ecommerce-React/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    └── data/
        └── products.js
```

## Important notes
- This is a front-end academic project. Checkout creates a local demo confirmation only. It does not connect to a payment gateway, shipping provider, inventory system or real order backend.
- Sign-in and sign-up are UI demonstrations only; no real authentication or password storage is implemented.
- Product photos are loaded from Unsplash over the internet. An internet connection is needed to display them.
- Product names, prices, ratings and review counts are sample content and are not real merchant listings.
- Before a real public launch, connect a secure backend, payment provider, authentication, inventory, shipping and order management. Add real terms, privacy policy and support contact details.
