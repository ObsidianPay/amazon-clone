<h1 align="center">
  <a href="https://amazon-clone-martstech.vercel.app/">
      <img width="200px" src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1000px-Amazon_logo.svg.png" alt="Amazon Logo" />
  </a>
  <br />
  Amazon-clone
  <br />
</h1>

<h4 align="center">
   Amazon Clone created with SvelteKit</a>.
</h4>

<p align="center">
   <img src="https://img.shields.io/github/v/release/MartsTech/amazon-clone" alt="Release" />
   <img src="https://vercelbadge.vercel.app/api/MartsTech/amazon-clone" alt="Deployment" />
   <img src="https://img.shields.io/github/license/MartsTech/amazon-clone" alt="License" />
</p>

<p align="center">
  <a href="#demo">Demo</a> •
  <a href="#key-features">Key Features</a> •
  <a href="#key-technologies">Key Technologies</a> •
  <a href="#setup">Setup</a> •
  <a href="#support">Support</a> •
  <a href="#license">License</a>
</p>

![Homepage Screenshot](static/screenshots/home.png?raw=true 'Homepage Screenshot')

---

![Order Screenshot](static/screenshots/order.png?raw=true 'Order Screenshot')

---

![Stripe Screenshot](static/screenshots/stripe.png?raw=true 'Stripe Screenshot')

---

## Demo

Here is a working live demo [here](https://amazon-clone-martstech.vercel.app/)

---

## Key Features

- Payment Processing (Stripe card payments, Stripe-hosted Checkout, cash on delivery)
- Authentication (email/password with verification, Google) with httpOnly session cookies
- Server-side rendering of the product catalogue
- Orders Stored in Firestore
- Persisted Cart and Bookmarks
- Validated forms with progressive enhancement
- Responsive Design
- Animations

---

## Key Technologies

- SvelteKit 3 + Svelte 5 (runes)
- shadcn-svelte + Tailwind CSS 4
- Superforms + Zod
- Firebase Auth / Firestore (client SDK + Admin SDK)
- Stripe
- Fake Store API

---

## Architecture

The server follows a CQRS layout, wired together in `src/lib/server/container.ts`:

```
src/
├── env.ts                      # typed environment variables ($app/env/public|private)
├── hooks.server.ts             # composes middleware with sequence()
├── lib/
│   ├── types/
│   │   ├── domain/             # Product, Order, UserDetails, SessionUser
│   │   ├── requests/           # Zod schemas + inferred request/form types
│   │   └── responses/          # API and form response shapes
│   ├── domain/                 # pure rules shared by browser and server (Pricing, ...)
│   ├── server/
│   │   ├── cqrs/               # CommandBus / QueryBus
│   │   ├── commands/           # state changes (CreateSession, PlaceCashOrder, ...)
│   │   ├── queries/            # reads (ListProducts, ListOrders, ...)
│   │   ├── services/           # SessionService, PaymentService, CartPricingService
│   │   ├── repositories/       # Product, User and Order repositories
│   │   ├── infrastructure/     # Firebase Admin, Stripe and Fake Store clients
│   │   ├── middleware/         # Authentication + route guard (by route id)
│   │   └── http/               # adapters for +server.ts endpoints and load functions
│   ├── client/                 # ApiClient, AuthClient, PaymentClient, CheckoutController
│   ├── stores/                 # cart, bookmarks and UI state (rune classes)
│   └── components/             # app components; ui/ is managed by the shadcn-svelte CLI
└── routes/                     # pages, form actions and /api endpoints
```

- **Reads** happen in server `load` functions that dispatch queries, so pages are server-rendered.
- **Writes** go through form actions (Superforms) or `/api` endpoints that dispatch commands.
- Cart prices are re-checked on the server before anything reaches Stripe or Firestore.

---

## Setup

Clone this repo and run `yarn install` to install all the dependencies.

Copy `.env.example` to `.env` and fill in the values:

- Firebase web app config (`PUBLIC_FIREBASE_*`) with the **Email/Password** and **Google** sign-in providers enabled
- A Firebase service account (`FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) for the Admin SDK
- Stripe keys (`PUBLIC_STRIPE_PUBLIC_KEY`, `STRIPE_SECRET_KEY`)

Then run `yarn dev` to start the application locally at http://localhost:5173.

| Script           | Description                    |
| ---------------- | ------------------------------ |
| `yarn dev`       | Start the dev server           |
| `yarn build`     | Build for production           |
| `yarn preview`   | Preview the production build   |
| `yarn run check` | Type-check with `svelte-check` |
| `yarn run lint`  | Prettier + ESLint              |
| `yarn test-all`  | Lint, type-check and build     |

> Use `yarn run check` rather than `yarn check`, which is a built-in Yarn command.

To add more shadcn-svelte components, use the CLI: `npx shadcn-svelte@latest add <component>`.

Test card: 4242 4242 4242 4242

---

## Support

Whether you use this project, have learned something from it, or just like it, please consider supporting it by buying me a coffee, so I can dedicate more time on open-source projects like this :)

<a href="https://www.buymeacoffee.com/martstech" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60px" width="217px" />
</a>

---

## License

> You can check out the full license [here](https://github.com/MartsTech/amazon-clone/blob/main/LICENSE)

This project is licensed under the terms of the **MIT** license
