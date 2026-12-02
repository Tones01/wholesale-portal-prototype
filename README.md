# Wholesale Portal Prototype

An interactive prototype of a B2B wholesale ordering portal for a Western Canadian cannabis distributor. I designed and built it end to end: the retailer storefront, multi-store buyer accounts, and the back-office tools the order desk uses.

**This is a demo.** All products, producers, stores, prices and invoices are sample data. No orders are placed. The site is 19+.

## What's in it

**Retailer portal**
- **Sign in:** buyer login for licensed retailers.
- **Home:** featured deals, quick filters, category browsing and curated collections.
- **Category page (Flower):** filterable catalogue with case pricing, retailer-specific pricing and stock levels.
- **Product detail:** order by store in one grid, so a buyer with three locations can split cases across them in a single step.
- **Account:** balances, invoices, credit limits, delivery planner and notices (recalls, past-due invoices, schedule changes), viewable per store or combined.
- **Store picker:** one buyer manages several store locations from a single account and ticks which stores they're ordering for. Each product shows one quantity box per ticked store.
- **Message your rep:** a chat button on every buyer page with call, text and email shortcuts. Each message carries the page it was sent from, so the rep has context.

**Back office**
- **Orders:** every portal order goes straight into the ERP (Microsoft D365) as a sales order, one per store. The back office tracks each one from received to picking, shipped and invoiced, and pulls out the few that need a person: a short-shipped line, a failed sync or a credit hold.
- **Catalogue (read only):** products come in from the master catalogue, with price and stock from D365. A product goes live when the warehouse receives it and hides when it sells out, so nobody adds, publishes or archives anything by hand. Staff see what's live, running low, incoming (with PO and due date) and sold out, and can tag products from here.
- **Collections:** Shopify-style collections that control the home page. Smart collections fill themselves from rules (tag, category, producer, on sale); manual ones are hand-picked. Set the home page order, feature a collection as a tile, schedule start and end dates, and keep drafts.
- **Tags:** create, rename and delete tags, and add or remove them on many products at once. Tags drive smart collections and the buyer filters.
- **Retail accounts:** each retailer's stores, licences, terms, credit limits and pricing group; which buyers can order for which stores, with invites; and new account requests from the sign-in page, approved with pricing and credit set up front.
- **Sale prices:** percent off with start and end dates and who funds it (supplier or Open Fields). Live, scheduled and ended sales show at a glance, and buyers see the sale badge, the crossed-out regular price and the end date everywhere.

## Demo-ready

- **Start here page** (`/start`) explains the problem, how the pieces fit together and the key decisions. It offers two doors: a 5-step buyer tour (a retailer ordering for several stores) and a 5-step team tour (the distributor's back office), plus a full 8-step tour through both. A bar at the bottom of each screen says what to try and where to go next.
- **Reset demo data** in the Prototype screens menu puts everything back to the sample state.
- **No dead ends:** menu links, quick filters, producers and rails open the Flower page pre-filtered (for example `/flower?tag=Craft` or `/flower?sale=1`). Anything outside the demo's scope shows a short note instead of doing nothing.
- **Search works:** the header search (or ⌘K) opens the Flower page filtered by what you typed.
- **No outside dependencies:** React and the fonts are self-hosted, so the demo runs even if a CDN is down.

## Design decisions

- **One way to order, everywhere.** Every quantity box on Home, Flower, the product page and Favourites writes straight to one shared cart, so a number on screen is always the number in the cart. The cart is the review step, grouped by store, and nothing is final until Submit.
- **Desktop first, phone friendly.** Wholesale buyers place large, multi-store orders at a desk, so the layout is designed for dense, scannable ordering on a laptop. On a phone, product rows swipe, the header stacks, and the size-by-store grid stacks so all three stores stay visible.
- **Multi-store first.** Pricing, ordering, invoices and notices all work per store or rolled up, because that's how chain retailers actually buy.
- **Merchandising without dev tickets.** The team sets collections, tags and sale prices themselves, and the home page updates on its own. Everything a buyer sees is driven by that data, not hard-coded.
- **The ERP stays the system of record.** Orders flow straight into D365, so nobody re-keys anything. Product data comes from the master catalogue and goes live on receipt. The back office shows status and exceptions instead of asking people to process orders or publish products by hand.

## Running it

The `site/` folder is a static build and is what gets deployed.

```bash
npm install
npm run build    # compiles source/ into site/
npm start        # serves site/ locally
```

`source/` holds the React (JSX) screens and the design system tokens. Use the "Prototype screens" button in the bottom-left corner of the live site to jump between screens.
