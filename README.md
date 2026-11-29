# VIVANO GRILL — Multi-Page Static Restaurant Website

Multi-page, mobile-first website for **Vivano Grill**, located at **Dr Bholanath Chakraborty Sarani, Belepole, Shibpur, Howrah, West Bengal 711104, India** (`+91 7439844855`).

## Tech Stack (Pure Static — Zero Build Step)
- **HTML5, CSS3, and Vanilla JavaScript** (`css/styles.css`, `js/data.js`, `js/store.js`, `js/ui.js`, `js/pages-public.js`, `js/pages-commerce.js`, `js/app.js`).
- Works immediately when double-clicking `index.html` (`file://`), via any local HTTP server, or deployed directly to **GitHub Pages**.
- Uses standard `<script defer>` and relative paths (no `<script type="module">` CORS issues on `file://` and no absolute `/` path issues on GitHub Pages subpaths).

## Pages Included
1. `index.html` — Homepage
2. `menu.html` — Complete Digital Menu (search, 12 category filters, veg/non-veg/egg filter, sort)
3. `product.html` — Dish Details (`?id=...` / `?product=...`)
4. `about.html` — About Us
5. `gallery.html` — Photo Gallery with Lightbox
6. `order.html` — Online Ordering + Swiggy & Zomato Partner Band
7. `cart.html` — Shopping Cart (persisted in `localStorage`)
8. `checkout.html` — Checkout (Delivery / Pickup, Cash on Delivery / Pay at Pickup, Razorpay hook)
9. `reservations.html` — Table Reservations with slot capacity & double-booking checks
10. `order-tracking.html` — Order Tracking
11. `contact.html` — Location, Google Map, Directions, Call & Contact Form
12. `account.html` — Guest Profile, Order History & 1-Tap Reorder
13. `admin.html` — Admin Dashboard (initial passcode: `vivano711104`)
14. `faq.html` — FAQ
15. `privacy.html` — Privacy Policy
16. `terms.html` — Terms & Conditions
17. `refund-policy.html` — Refund & Cancellation Policy

## Configuration & Production Notes
- **Admin Dashboard (`admin.html`)**: Default passcode is `vivano711104` (changeable inside Admin Settings). In pure static mode, changes persist in browser `localStorage`. For multi-device persistence, connect a backend API.
- **Swiggy & Zomato**: Configured in `js/data.js` (`SWIGGY_RESTAURANT_URL`, `ZOMATO_RESTAURANT_URL`) and editable in Admin -> Delivery & Payment.
- **Razorpay / Online Payments**: Enter your public `rzp_live_...` / `rzp_test_...` Key ID in Admin -> Delivery & Payment. Production signature verification requires a backend server endpoint; without a backend, online payments cannot be server-verified and guests are guided to Cash on Delivery / Pay at Pickup.
- **Images**: Stored locally in `assets/images/` (`hero-feast.jpg`, `kebab-platter.jpg`, `biryani-handi.jpg`, `dining-ambience.svg`). Replace them directly or upload new images inside the Admin Dashboard.
