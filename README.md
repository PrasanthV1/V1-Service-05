# V1 Service — Grocery Marketplace

Production frontend for V1 Service: a two-role (Customer / Seller) grocery
marketplace. No delivery partner role, no admin role, no platform
commission — sellers keep 100% of delivery charges and pay a flat monthly
subscription instead.

**All 16 phases are complete.** This is the full app: Setup,
Authentication, Customer Home, Shop Page, Product Page, Cart, Checkout,
Customer Orders, Seller Dashboard, Product Management, Seller Order
Management, Seller Shop Profile, V Coins, Subscription, Notifications,
and Legal pages. A handful of routes outside the original 16-phase list
(Search, Wishlist, Customer Profile/Edit Profile, saved Addresses as a
standalone page) still render a placeholder — see "What's intentionally
still a placeholder" near the bottom of this file for exactly which
ones and why.

---

## Tech stack

React 19 · TypeScript (strict) · Vite · React Router · TanStack Query ·
Zustand · Tailwind CSS v4 · shadcn/ui (hand-wired) · React Hook Form · Zod ·
Axios · Firebase (Auth, Firestore, Storage, Cloud Messaging) · Framer
Motion · Recharts

## Architecture: Container → Presenter → View

Every feature module under `src/features/<name>` is split into three
folders:

- **`views/`** — pure UI. Receives already-formatted props, renders
  markup, fires callbacks. No `useQuery`, no Firestore calls, no business
  rules. Should be trivially storybook-able.
- **`containers/`** — business logic. Owns data fetching (TanStack
  Query), mutations, form submission, and orchestration. Passes
  formatted data down to a View.
- **`presenters/`** — formatting/mapping/transform functions (pure,
  synchronous, no side effects). Turn a raw Firestore document into
  something a View can render directly (e.g. paise → ₹, an ISO
  timestamp → "2h ago", a discount calculation).

Nothing in `views/` should import Firebase, Axios, or Zustand directly.
If a View needs data, it comes from its container as props.

## Folder structure

```
src/
  app/
    providers/     # QueryProvider, ThemeProvider, AuthProvider — composed in AppProviders
    routes/         # router.tsx (route tree), RouteGuards.tsx (RequireAuth/RequireRole), RouteScaffold.tsx
  config/           # env.ts, routes.ts (ROUTES registry), constants.ts (QUERY_KEYS, SUBSCRIPTION_PLANS, BUSINESS_RULES)
  types/            # domain types: user, shop, product, cart, order, coins, subscription, notification
  lib/              # utils.ts (cn), format.ts (currency/date/distance formatting — shared by all presenters)
  services/
    firebase/       # firebase.config.ts, auth.service.ts — thin SDK wrappers, no business logic
    api/            # http-client.ts — optional Axios instance for a custom backend, if you add one
  store/            # Zustand: auth.store (session), cart.store (persisted), ui.store (theme)
  components/
    ui/             # shadcn-style primitives: Button, Input, Label, Card, Badge, Skeleton, Avatar, Separator
    common/         # cross-feature reusable pieces: PriceTag, OrderStatusBadge, EmptyState, ErrorState, PageLoader
    layout/         # CustomerShell (+ TopBar, BottomNav), SellerShell (+ Sidebar, TopBar), AuthShell
  features/
    auth/
    customer/{home,shop,product,cart,checkout,orders,profile,wallet}/
    seller/{dashboard,products,orders,shop-profile,subscription}/
    notifications/
    legal/
```

Each `features/*/*` module already has empty `views/`, `containers/`,
`presenters/`, `components/` folders ready for its phase.

## Design system

Direction: premium, Apple-inspired, glassmorphism, soft shadows, rounded
cards (see brief). Tokens live in `src/index.css`:

- **Color** — "Basil" (deep fresh green, primary/brand) + "Papaya" (warm
  orange, CTAs/offers/discounts) + "Sage" (neutral grays with a faint
  green cast). Full light/dark semantic token mapping (`--background`,
  `--primary`, `--card`, etc.) so `bg-primary`, `text-foreground` and
  friends work as expected, and dark mode is a single `.dark` class away.
- **Type** — Manrope (display/headings), Inter (body), JetBrains Mono
  (numeric data). Signature detail: every price, MRP, SKU, order number,
  and pickup OTP renders in tabular mono type via the `.font-numeric`
  class / `<PriceTag>` component.
- **Glass** — `.glass-panel` utility class for the floating bottom nav,
  top bars, and auth card.

## State management split

- **Zustand** (`src/store`) — client-only state: the current auth
  session snapshot, the shopping cart (persisted to localStorage,
  scoped to one shop at a time per the "shop owner controls delivery
  charge / COD" business rule), theme preference.
- **TanStack Query** (`src/app/providers/QueryProvider.tsx`) — all
  server state: shop/product documents, orders, reviews, notifications.
  Query keys are centralized in `src/config/constants.ts` (`QUERY_KEYS`)
  so cache invalidation stays consistent across containers.

## Connecting your Firebase project

The frontend reads Firebase config only from environment variables —
nothing is hardcoded, so you can wire up your own project without
touching app code:

1. `cp .env.example .env.local`
2. Fill in the Firebase Console values (Project Settings → General →
   Your apps → SDK config), plus Razorpay/Google Maps keys if used.
3. Restart `npm run dev`.

Until `.env.local` is filled in, `isFirebaseConfigured` (exported from
`src/services/firebase`) is `false` and the app boots safely without
crashing — it just can't sign in or read data yet.

**Firestore collections this frontend expects** (create these + write
Security Rules before Phase 2 auth screens go live):
- `users/{uid}` — matches the `CustomerUser | SellerUser` union in
  `src/types/user.types.ts`
- `shops/{shopId}`, `products/{productId}`, `orders/{orderId}`,
  `reviews_shops/{id}`, `reviews_products/{id}`,
  `coin_transactions/{id}`, `notifications/{id}`,
  `seller_subscriptions/{sellerId}`, `subscription_invoices/{id}`,
  `coupons/{id}`

## Business rules encoded in code, not just docs

`src/config/constants.ts` → `BUSINESS_RULES`:
```ts
platformCommissionPercent: 0   // V1 Service takes zero commission, ever
deliveryChargeOwnedBy: 'shop_owner'
codConfigurableByShop: true
```

## Commands

```bash
npm run dev       # start dev server (http://localhost:5173)
npm run build     # tsc -b && vite build — type-checks before bundling
npm run preview   # preview the production build locally
npm run lint      # ESLint
```

## Roadmap

| Phase | Module | Status |
|---|---|---|
| 1 | Project setup & architecture | ✅ Done |
| 2 | Authentication (customer + seller login/register/forgot-password, role-based, logout) | ✅ Done |
| 3 | Customer Home (categories, offers, nearby shops, popular/trending products) | ✅ Done |
| 4 | Shop Page | ✅ Done |
| 5 | Product Page | ✅ Done |
| 6 | Cart | ✅ Done |
| 7 | Checkout | ✅ Done |
| 8 | Customer Orders | ✅ Done |
| 9 | Seller Dashboard | ✅ Done |
| 10 | Product Management | ✅ Done |
| 11 | Seller Order Management | ✅ Done |
| 12 | Seller Shop Profile | ✅ Done |
| 13 | V Coins | ✅ Done |
| 14 | Subscription | ✅ Done |
| 15 | Notifications | ✅ Done |
| 16 | Legal pages | ✅ Done |

All 16 phases are built. The remaining `<RouteScaffold />` usages in
`src/app/routes/router.tsx` are for routes outside this roadmap —
see "What's intentionally still a placeholder" further down.

## What Phase 2 (Authentication) added

- `src/features/auth/` — full Container/Presenter/View split:
  - `schemas/` — Zod schemas for login, customer register, seller
    register, forgot password (strong password rules, phone format,
    terms checkbox, password-confirmation match)
  - `views/` — `LoginView` (shared by customer + seller via a `role`
    prop and `RoleTabs` switcher), `RegisterCustomerView`,
    `RegisterSellerView` (collects shop name), `ForgotPasswordView`
    (with a "check your email" success state)
  - `containers/` — `LoginContainer` (verifies the signed-in profile's
    role matches the tab used, so a seller can't log in on the
    customer tab and vice versa), `RegisterCustomerContainer`,
    `RegisterSellerContainer` (also provisions a `pending`-verification
    shop record), `ForgotPasswordContainer` (doesn't reveal whether an
    email is registered), `useLogout` (clears session + cart, redirects)
  - `presenters/auth-error.presenter.ts` — maps raw Firebase error
    codes to user-facing copy
- `src/services/repositories/users.repository.ts` — creates/reads the
  `users/{uid}` Firestore document
- `authService.setRememberMe()` — toggles Firebase's local vs session
  persistence before sign-in
- `RootRedirect` — sends `/` to the right place based on auth/role state
- Working logout buttons wired into `CustomerTopBar` and `SellerSidebar`

## What Phase 3 (Customer Home) added

- `src/services/repositories/{shops,products,categories}.repository.ts`
  — Firestore reads, reused by later phases (Shop Page, Search)
- `src/features/customer/home/presenters/` — distance (Haversine),
  open/closed business-hours logic, discount/price card mapping
- `src/hooks/useGeolocation.ts` — browser geolocation, used to sort
  nearby shops by distance when permission is granted
- `HomeContainer` → `HomeView`, with loading skeletons, empty states,
  and retry-on-error for every section (categories, offers, nearby
  shops, popular products, trending products)
- Reusable `ShopCard` / `ProductCard` in `components/common`, meant to
  be reused by Shop Page (Phase 4), Product Page (Phase 5), and Search
- Home search bar filters visible shops client-side as you type;
  pressing Enter routes to `/app/search?q=...` (a dedicated Search
  results screen isn't in the 16-phase list — build it out when Phase 4
  or a later polish pass needs it)

## What Phase 4 (Shop Page) added

- `src/lib/shop-status.ts` — distance/ETA/open-closed/weekly-schedule
  logic extracted here (was duplicated between Home and Shop presenters)
  so it has one source of truth
- `shopsRepository.getById`, `productsRepository.getByShop` (with
  optional category filter), new `shopReviewsRepository` (read-only —
  writing a review is wired up once Order Completion exists, Phase 8/11)
- `src/features/customer/shop/` — header with banner/logo/rating/open
  state, click-to-call, click-to-WhatsApp, Google Maps link, pickup/
  delivery/COD badges, business hours list, category-filtered product
  grid, and a reviews section with a star-breakdown bar chart
- `ProductCard` (in `components/common`, shared with Home) now supports
  optional Add-to-Cart / quantity-stepper props — Home doesn't pass
  them (browse-only), Shop Page does (buy directly from the grid)
- Adding a product wires straight into the Phase-1 `cart.store` — since
  the cart is scoped to one shop at a time, adding from a different
  shop than what's already in the cart replaces it (Cart phase, 6,
  should surface a confirmation dialog for this rather than doing it
  silently — noted as a follow-up)

## What Phase 5 (Product Page) added

- `productsRepository.getRelated` (same shop + category), new
  `productReviewsRepository`, `categoriesRepository.getById`, and
  `usersRepository.setWishlisted` (Firestore `arrayUnion`/`arrayRemove`
  on `wishlistProductIds`, with an optimistic update in the auth store
  that rolls back on failure)
- `src/features/customer/product/` — animated image gallery (swipe
  between images via thumbnails/dots, Framer Motion crossfade), full
  product info (MRP/selling price/discount, stock level with a "only N
  left" low-stock nudge, category, brand, weight, SKU, description),
  wishlist heart with a tap animation, Share (native Web Share API,
  falls back to copy-link), a sticky Add to Cart / quantity stepper /
  Buy Now bar with an animated "Added to cart" confirmation, reviews,
  and a Related Products rail (same shop + category)
- Buy Now adds the item (if not already in cart) and routes straight to
  `/app/checkout` — that route is still a Phase-7 scaffold today, so
  it'll show the placeholder until Checkout is built, but the flow
  itself is wired correctly
- Wishlist requires sign-in; an unauthenticated tap routes to `/login`
  rather than failing silently

## What Phase 6 (Cart) added

- New `Coupon` type + `coupons.repository.ts` — coupons are shop-scoped
  (an offer-tools feature gated to Growth+ plans in Phase 14), validated
  against a `coupons` collection you'll need to seed once a seller-side
  "create coupon" UI exists. Case-insensitive code match, checks active
  window and minimum order, and caps the discount at `maxDiscountInPaise`
  when set.
- `features/customer/cart/presenters/order-summary.presenter.ts` — pure,
  unit-testable functions for subtotal/delivery/tax/discount/total. Tax
  is deliberately shown as an explicit ₹0 line (`BUSINESS_RULES.taxRatePercent`)
  rather than hidden, since no per-shop tax configuration exists yet —
  wire this up before launching anywhere that requires it.
- Full cart UI: quantity stepper + remove per item (animated with
  Framer Motion), a Pickup/Delivery toggle that only enables options the
  shop actually offers and defaults sensibly once shop data loads,
  coupon entry with inline validation errors, an order summary card, and
  a sticky checkout bar that disables itself below the shop's minimum
  order (with a "add ₹X more" nudge) or before a fulfilment method is
  chosen
- Proceed to Checkout routes to `/app/checkout` — still Phase 7's
  scaffold, wired correctly and ready for that phase to fill in

## What Phase 7 (Checkout) added

- New `ordersRepository` (writes the final `orders/{orderId}` document)
  and `usersRepository.updateAddresses` (saved-address CRUD, stored as a
  full array on the user doc rather than a subcollection — customers
  rarely have more than a handful, so one write per change is simpler
  than subcollection queries)
- New `Dialog` primitive in `components/ui` (Radix-based) — first used
  for the "Add Address" modal, ready to reuse anywhere else a modal is needed
- `src/services/payment/razorpay.ts` — loads Razorpay's checkout script
  and opens the hosted widget for UPI/Card/Net Banking (wallets surface
  automatically inside Razorpay's own UI). **Read the comment in that
  file before launching**: it passes `amount` directly from the client
  for demo simplicity, but Razorpay's own guidance is to create the
  `order_id` server-side and verify the payment signature server-side
  too — that needs a real backend endpoint before this goes live with
  real money. Until `VITE_RAZORPAY_KEY_ID` is set, online payment
  attempts fail gracefully with "Online payments aren't set up yet,"
  the same degrade-gracefully pattern used for Firebase.
- Checkout flow: address selection (only asked for `delivery`, skipped
  entirely for `pickup`), payment method (Cash on Delivery only appears
  if `shop.codEnabled`), an order summary, and a Place Order button that
  disables itself until every required piece is chosen
- On success: writes the order, clears the cart, and shows an animated
  confirmation screen with the order number — "Track Order" links to
  `/app/orders/:orderId`, which is Phase 8's scaffold today

## What Phase 8 (Customer Orders) added

- `ordersRepository.getByCustomer` (order history), `getById` and, for
  live tracking, `subscribeById` — Order Details uses a real-time
  Firestore listener so status changes the seller makes (accept →
  preparing → ready) appear on the customer's screen without a refresh
- Order History with status tabs (Pending / Preparing / Ready /
  Completed / Cancelled), each order card showing shop, item summary,
  order number, date, and total
- Order Details: an animated vertical timeline that adapts to pickup vs
  delivery flow (pickup skips "Out for Delivery", delivery skips "Ready
  for Pickup"), a pickup OTP card once the shop marks the order ready,
  full delivery address, itemized order summary, and a "Rate this Shop"
  prompt once an order is completed
- **Scope note:** "Rate this Shop" currently links to the Shop Page
  rather than opening a review-submission form inline — actually
  writing a review (`shopReviewsRepository` is read-only today) wasn't
  part of the 16-phase list, so it's a natural follow-up rather than
  something silently skipped
- Cancelled orders show a clear "This order was cancelled" state instead
  of a timeline that would otherwise look stuck partway through

## What Phase 9 (Seller Dashboard) added

- `ordersRepository.getByShop` — seller-side order queries (customer
  side already had `getByCustomer` from Phase 8)
- `features/seller/dashboard/presenters/dashboard-metrics.presenter.ts`
  — pure aggregation over the shop's orders/products: today's order
  count, pending count, today's + total revenue, active product count,
  a low-stock count (≤5 units), and a 7-day revenue series for the chart.
  Revenue only counts orders past `accepted` (a `placed` order that's
  never been accepted isn't revenue yet) — that judgment call is
  isolated in one function so it's easy to revisit.
- Dashboard UI: metric cards, a 7-day revenue bar chart (Recharts —
  now actually wired in, not just an installed dependency), a low-stock
  warning banner, and a recent-orders list linking to Seller Order
  Details (`/seller/orders/:orderId`, still Phase 11's scaffold)
- `VerificationBanner` surfaces the `shopVerificationStatus` set during
  seller registration (Phase 2) — sellers see "pending verification" or
  "rejected" right on their dashboard instead of that status being
  invisible until Shop Profile (Phase 12) exists
- **Scope note:** there's no admin/moderator role in this app (by
  design — only Customer and Seller), so nothing currently *changes* a
  shop's `verificationStatus` from `pending` to `verified`. That has to
  happen via a manual Firestore edit or a future internal tool until
  one exists — surfaced here rather than left as a silent dead end.

## What Phase 10 (Product Management) added

- New `storageService` (`src/services/firebase/storage.service.ts`) —
  uploads product images (and shop logo/banner, ready for Phase 12) to
  Firebase Storage and returns the download URL
- `productsRepository` gained `create`, `update`, `setActive`, `delete`,
  and `getAllByShop` (Inventory needs to see inactive/out-of-stock
  products too, unlike the customer-facing `getByShop` which only
  returns active ones)
- Product form (shared between Add and Edit by the presence of
  `:productId`): multi-image upload with preview/remove, category
  picker (from the platform's global category list — categories
  themselves aren't seller-managed), MRP/selling price entered in ₹ and
  converted to paise on save, stock, weight, SKU, optional barcode, and
  an optional per-product "Special Offer" (discount % + expiry) —
  distinct from the shop-wide coupons added in Phase 6
- Inventory list: search by name/SKU, filter by category and by status
  (active/inactive/low-stock/out-of-stock), quick Activate/Deactivate
  toggle, and Delete with a confirmation dialog. Delete is a hard
  delete — safe to do even for products with past orders, since
  `OrderLineItem` snapshots the name/image/price at purchase time
  rather than referencing the live product doc.
- **Judgment call:** "Deactivate" (soft, reversible) and "Delete"
  (hard, permanent) are offered as two different actions rather than
  one — a seller temporarily out of an ingredient shouldn't have to
  lose their listing's history/SKU to hide it from customers.

## What Phase 11 (Seller Order Management) added

- `ordersRepository.updateStatus` — pure I/O; the actual transition
  logic (what status comes next, whether it needs a pickup OTP, what
  the customer should be told) lives in
  `features/seller/orders/presenters/order-status-flow.presenter.ts`,
  isolated on purpose so the state machine is one readable, testable
  place rather than scattered across UI handlers
- New `notificationsRepository` — every status change a seller makes
  writes an `AppNotification` doc for the customer (`accepted`,
  `preparing`, `ready_for_pickup`, `out_for_delivery`, `completed`,
  `cancelled` each have their own copy). This is real, functional
  "Notification to Customer" — Phase 15 still needs to build the UI
  that *reads* this collection (a notification bell/center), but the
  data is being written correctly starting now, the same way orders
  existed before Order Details could read them.
- **Deliberately not built:** push notifications (Firebase Cloud
  Messaging). `getMessagingIfSupported()` exists from Phase 1 as
  scaffolding, but actually sending a push requires a server (a Cloud
  Function or backend calling the FCM Admin SDK) — there's no backend
  in this project. The in-app notification above covers the "customer
  finds out their order status changed" requirement without needing
  one; add FCM later if native push alerts become a requirement.
- Order flow: New → Accept → Preparing → Ready for Pickup **or** Out
  for Delivery → Completed, with Cancel available any time before
  fulfilment starts. Pickup orders generate a 4-digit OTP the moment
  they're marked ready; completing that order requires the seller to
  enter the code the customer shows them (verified client-side against
  the order's stored OTP — see the security note below).
- Order Management list (status tabs with live counts, one-tap primary
  action per order) and Order Details (same actions, plus the
  customer's name/phone for pickup/delivery coordination, and the same
  `OrderTimeline` component from Phase 8 reused here rather than
  rebuilt)
- **Security note:** pickup OTP verification currently compares the
  entered code against the order document's `pickupOtp` field
  client-side. That's fine for a v1 given the Firestore Security Rules
  you write should already restrict order updates to the order's own
  shop owner — but if this needs to be airtight against a malicious
  client, move the comparison into a Cloud Function or backend
  endpoint rather than trusting the browser.

## What Phase 12 (Seller Shop Profile) added

- `shopsRepository.update` and `shopReviewsRepository.reply` — sellers
  can now edit every field on their shop and reply to a customer
  review (closing the loop `ReviewsSection` opened back in Phase 4)
- Logo and banner upload via `storageService.uploadShopAsset` (added
  the underlying service in Phase 10, this is its first real use for
  shop-level assets rather than product images)
- Full address form plus latitude/longitude, with a "Use my current
  location" button (via the same `useGeolocation` hook from Phase 3)
  as the practical way to set the map pin
- **Honest gap, called out rather than faked:** there's no Google Maps
  geocoding wired up (`VITE_GOOGLE_MAPS_API_KEY` exists as an env var
  slot but nothing calls the Geocoding API yet), so a seller typing an
  address doesn't automatically get correct coordinates from it. "Use
  my current location" works if they're physically at the shop when
  editing; anything more automatic (address autocomplete → lat/lng)
  needs the Google Maps/Places API actually integrated, which wasn't
  part of the 16-phase list.
- Weekly business hours editor (day-by-day open/closed + time ranges)
  and a holiday manager (one-off closure dates with an optional
  reason) — both feed directly into the `computeShopOpenState` logic
  from Phase 4's `lib/shop-status.ts`, so changes here immediately
  affect the "Open now" badge customers see on the Shop Page
- Pickup/Delivery toggles (at least one must stay enabled — the form
  won't let a seller turn off both), delivery radius, delivery charge,
  minimum order, and Cash on Delivery — the exact settings the Cart
  and Checkout phases already read from the shop document
- Read-only rating summary plus the full review list with an inline
  reply box per review

## What Phase 13 (V Coins) added

- New `coinsRepository` — `earn`/`redeem` run as Firestore
  **transactions** (`runTransaction`), so the user's `vCoinsBalance`
  and the `coin_transactions` ledger can never drift apart even under
  concurrent writes. `V_COINS_RULES` in `config/constants.ts` is the
  single place every rate lives: 1 coin = ₹0.10, 1 coin earned per ₹10
  spent, daily login +10, referral +50/+50, coins expire after 365 days
  (expiry is modeled on the transaction but nothing currently sweeps
  expired coins out of the balance — see gap below).
- **Earning is wired into real flows, not simulated:** Checkout (Phase
  7) now awards purchase coins on the order's final paid total right
  after the order is created; registering via a referral link
  (`/register?ref=<uid>`) awards both the new customer and the
  referrer the moment the account is created. Daily login is a
  one-tap claim on the Wallet screen, capped at once per calendar day
  by checking for an existing `daily_login` transaction from today.
- Wallet screen: an animated coin balance (count-up + floating coin
  motion, Framer Motion), Daily Login card, Refer-a-Friend card with a
  copy-to-clipboard link, and full coin history with earn/redeem icons
- **Redeeming is wired into Checkout, not just displayed:** a "Use V
  Coins" toggle lets the customer apply up to their balance (capped so
  it can't exceed the order total) as a discount, shown as its own
  line separate from any coupon. Coins are actually deducted — via the
  same atomic `redeem` transaction — right after the order is
  successfully created, not before, so a failed order never strands
  spent coins.
- Balance is now visible everywhere: a coin chip in the customer top
  bar links straight to the Wallet.
- **Known gap, not silently skipped:** nothing currently expires coins
  past their `expiresAt` date — that requires either a scheduled Cloud
  Function (no backend exists in this project) or a client-side sweep
  on wallet load, neither of which was built. The data needed to add
  either later (`expiresAt` on every earned transaction) is already
  there.
- **Not built:** Birthday Rewards and Review Rewards. `CoinEarnReason`
  already includes `'birthday'` and `'review'` and `coinsRepository.earn`
  accepts them, but nothing calls `earn(..., 'birthday')` or
  `earn(..., 'review')` yet — birthday requires a birthdate field this
  app doesn't collect anywhere, and review rewards need product/shop
  review *submission* (still read-only per Phase 4/8's notes) to exist
  first. Wiring either up is a small addition once those prerequisites
  land, not a redesign.

## What Phase 14 (Subscription) added

- New `subscriptionsRepository` — `getCurrent`/`getInvoices` reads, and
  `subscribeOrRenew` which handles both "first subscription" and
  "renewal" as one write path. Renewing before the current plan
  expires extends from the existing expiry date rather than from
  today, so a seller who renews a few days early doesn't lose the time
  they already paid for.
- Real payment via the same Razorpay integration from Phase 7 — the
  same "amount passed client-side, production should verify
  server-side" caveat from that phase's README section applies here
  too, now for subscription charges as well as orders.
- Plan comparison cards (Starter ₹99 / Growth ₹199 / Premium ₹399,
  pulling straight from `SUBSCRIPTION_PLANS` in `config/constants.ts` —
  no duplicated pricing anywhere), a current-plan status banner that
  changes tone as the renewal date approaches (calm → amber inside 5
  days → red once expired), and a real Payment History list
- **Invoices are real records, not PDFs.** Each payment writes a
  `subscription_invoices` document with amount/plan/date/status, viewable
  in a receipt-style dialog with a "Print / Save as PDF" button (uses
  the browser's native print-to-PDF rather than a PDF-generation
  library). `SubscriptionInvoice.invoiceUrl` exists in the type for a
  future hosted-PDF version but is `null` today — generating and
  hosting an actual PDF file needs either a Cloud Function or a
  backend endpoint, neither of which exists in this project.
- **Deliberately not built:** Cancel/downgrade flow and auto-renew.
  The 16-phase brief's Phase 14 scope was Upgrade, Renew, Payment
  History, and Invoices — all four are done. Auto-renew in particular
  would need a scheduled job charging a saved payment method
  unattended, which isn't something a frontend-only app can do safely;
  `SellerSubscription.autoRenew` exists in the type and is always set
  to `false` today, reflecting that manual renewal is the only
  supported path.

## What Phase 15 (Notifications) added

- `notificationsRepository` gained `subscribeByUser` (live Firestore
  listener), `markAsRead`, and `markAllAsRead` (batched) — the write
  side (`create`) already existed from Phase 11, where seller status
  changes started populating this collection
- A shared `NotificationsContainer`/`NotificationsView` used by
  **both** `/app/notifications` and `/seller/notifications` — the
  underlying data and behavior (list, mark read, settings) are
  identical for both roles, so this is one implementation rather than
  two near-duplicates
- Live unread-count badges on the customer top bar's bell, the seller
  sidebar's Notifications item, and the seller mobile top bar's bell —
  all three read from the same `useUnreadNotificationsCount` hook, so
  a new notification shows up instantly everywhere without a page
  refresh
- Tapping a notification marks it read and follows its `deepLink`
  (e.g. straight to the relevant order) if it has one
- Notification Settings: per-category (Order / Offer / System) toggles
  that filter what appears in the Notification Center on this device
- **Scoped honestly:** these settings toggles are a client-side
  display filter stored in localStorage, not a real subscription
  management system — there's no push infrastructure in this project
  (see Phase 11's note on Firebase Cloud Messaging needing a backend)
  to actually stop a category of notification from being generated or
  delivered elsewhere. Turning off "Offers" here hides offer
  notifications in the list on this device; it doesn't unsubscribe the
  account from anything server-side. Documented in a code comment on
  the store itself so this doesn't get mistaken for more than it is.

## What Phase 16 (Legal pages) added

- Ten static-content pages — About Us, Contact Us, Privacy Policy,
  Terms & Conditions, Refund Policy, Cancellation Policy, Delivery
  Policy, Cookie Policy, Help Center, and FAQ — sharing one
  `LegalPageLayout` (back button, consistent header, cross-links to
  every other legal page in a footer nav) so there's a single place to
  update the look of all of them.
- **The content is real, not lorem ipsum.** Every policy describes
  this specific app's actual rules — zero commission, shop-owned
  delivery charges, the pickup-OTP model, how V Coins behave on a
  refund, manual (non-auto) subscription renewal, and exactly what
  gets stored in local browser storage (session, cart, theme,
  notification preferences) versus what Razorpay's widget may set on
  its own. If a business rule changes elsewhere in the app, these
  pages should be updated to match — they're not generic filler text.
- Contact Us has a working form: submitting it opens the user's email
  client with the message pre-filled via a `mailto:` link. There's no
  backend to receive a support ticket in this project, so this is the
  honest version of "contact form" available without one — swap it for
  a real ticketing/email API integration when a backend exists.
- FAQ and Help Center are genuinely two different things here: Help
  Center is a topic directory that deep-links into the relevant real
  screen (Orders, Delivery Policy, Subscription, etc.), while FAQ is a
  self-contained accordion with role-specific questions (customer vs.
  seller) that doesn't require navigating away.
- No new dependency was pulled in for the FAQ accordion — it's a small
  local component using `useState`, since Radix's accordion primitive
  wasn't already part of the stack and one page didn't justify adding it.

**This closes out all 16 phases from the original roadmap.** What's
below covers the small number of routes that exist outside that list.

## What's intentionally still a placeholder

These aren't part of the original 16-phase plan, so they were never
built — routing to them still resolves correctly and shows a labeled
scaffold rather than a broken link:

- **Search** (`/app/search`) — Home's search bar already does client-side
  filtering as you type; a dedicated results page with its own
  filters/sorting wasn't in any of the 16 phases.
- **Wishlist** (`/app/wishlist`) — the underlying data exists
  (`wishlistProductIds` on the customer profile, toggled from the
  Product Page in Phase 5) but no page lists them yet.
- **Customer Profile / Edit Profile** (`/app/profile`,
  `/app/profile/edit`) — account editing and delete-account, listed
  under Authentication in the original brief but not part of the
  compact Phase 2 prompt that was actually used to build it.
- **Standalone Addresses page** (`/app/profile/addresses`) — address
  management works today, just inline inside Checkout (Phase 7) rather
  than as its own settings page.

## Known placeholders to swap before shipping

- `public/icons/icon-192.png` and `icon-512.png` referenced by
  `public/manifest.webmanifest` don't exist yet — drop in real app icons.
- `public/favicon.svg` is still the default Vite icon.
- `SUPPORT_EMAIL` / `SUPPORT_PHONE` in `features/legal/views/ContactView.tsx`
  are placeholder contact details — replace with your real support
  channels before launch.
