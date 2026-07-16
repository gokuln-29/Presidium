# Luxury Corporate Gifting Platform — Implementation Plan

**Codename:** (TBD — suggest something like "Atelier" / "Presidium" / client's brand name)
**Type:** B2B luxury corporate gifting platform — quote-based commerce, not a shop.
**Reference bar:** Apple / Rolls-Royce / Porsche / Stripe / Linear / Framer — restrained, editorial, confident.

---

## 0. Guiding Principles

1. **This is a quotation platform, not a cart.** No checkout, no payment capture on the public site. The entire commerce funnel ends at "Quote Request Submitted." Never let cart/ecommerce UX patterns leak in (no "Buy Now", no prices-as-primary-CTA styling).
2. **Restraint over decoration.** Luxury reads through whitespace, typography rhythm, and one accent color used sparingly (gold, <5% of any viewport). Framer Motion should be felt, not seen — 200–400ms, no bounce.
3. **Admin is a separate product.** The dashboard is a dark, dense, SaaS-grade tool (Linear/Stripe Dashboard energy) — deliberately *not* styled like the public luxury site.
4. **Everything server-first.** RSC by default; client components only for interactivity (filters, quote basket, forms, animations, image zoom).
5. **i18n and RTL are architectural, not cosmetic.** Arabic support means logical CSS properties (`ps-`/`pe-` not `pl-`/`pr-`), a `[locale]` route segment, and mirrored layouts from day one — retrofitting RTL later is expensive.

---

## 1. Tech Stack (confirmed + notes)

| Layer | Choice | Note |
|---|---|---|
| Framework | Next.js (App Router, latest stable) | Spec says "16" — use whatever is current stable at build time; App Router + Server Actions either way |
| Language | TypeScript (strict) | |
| Styling | Tailwind CSS + shadcn/ui | shadcn as unstyled primitives, fully re-skinned to design tokens — not default shadcn look |
| Animation | Framer Motion | |
| Icons | Lucide | |
| ORM/DB | Prisma + PostgreSQL | Supabase or Neon for managed Postgres; Prisma migrations |
| Auth | NextAuth (Auth.js) | Credentials + optional Google SSO for admin; JWT session strategy, role in token |
| Media | Cloudinary | Upload widget + `next-cloudinary` for optimized delivery, transformations, 360/video |
| Forms | React Hook Form + Zod | Shared Zod schemas between client validation and Server Action validation |
| Data mutation | Server Actions (primary) + a few Route Handlers for webhooks/PDF/export | |
| i18n | `next-intl` | App Router native, supports `[locale]` segments + RTL |
| PDF generation | `@react-pdf/renderer` or Puppeteer (server) | For quote PDFs, invoices, product datasheets |
| Email | Resend or Nodemailer+SMTP (configurable in Settings) | Quote confirmations, admin notifications |
| Charts (admin) | Recharts (via the `dataviz` design approach) | |
| Hosting | Vercel (app) + managed Postgres + Cloudinary | Edge-friendly, ISR support |
| Search | Postgres full-text (pg_trgm) initially; swappable for Algolia/Meilisearch later | AI search layered on top, not a replacement |

---

## 2. Monorepo / Project Structure

Single Next.js app, route-group separated. Not a monorepo — no justification for the complexity at this scope.

```
/app
  /[locale]
    /(public)
      /page.tsx                    → Homepage
      /products/page.tsx           → PLP
      /products/[slug]/page.tsx    → PDP
      /categories/[slug]/page.tsx
      /industries/[slug]/page.tsx
      /solutions/page.tsx          → Corporate Solutions
      /about/page.tsx
      /gallery/page.tsx
      /blog/page.tsx
      /blog/[slug]/page.tsx
      /contact/page.tsx
      /quote-basket/page.tsx       → the "cart" equivalent
      /request-quote/page.tsx      → final quote submission form
      layout.tsx                   → public nav/mega-menu/footer shell
    /(admin)
      /dashboard/page.tsx
      /products/*
      /categories/*
      /quotes/*
      /customers/*
      /orders/*
      /blog/*
      /cms/*
      /settings/*
      layout.tsx                   → dark sidebar shell, auth-gated
    /(auth)
      /login/page.tsx
  /api
    /webhooks/*
    /pdf/quote/[id]/route.ts
    /uploads/sign/route.ts         → Cloudinary signed upload
/components
  /ui                              → shadcn primitives, re-themed
  /marketing                       → hero, mega-menu, testimonials, etc.
  /product                         → gallery, tier-pricing table, spec table
  /quote                           → quote basket drawer, quote form
  /admin                           → dashboard widgets, data tables, editors
/lib
  /prisma.ts
  /auth.ts
  /validations                    → Zod schemas (shared client/server)
  /actions                        → Server Actions grouped by domain
  /cloudinary.ts
  /pdf
  /email
/prisma
  /schema.prisma
  /seed.ts
/messages
  /en.json
  /ar.json
```

---

## 3. Data Model (Prisma — entity outline)

Core entities, grouped by domain. Full field lists will mirror the spec's "Product Fields" section exactly.

**Identity & Access**
- `User` (id, name, email, passwordHash, role: `ADMIN|MANAGER|SALES|EDITOR`, image)
- `Account` / `Session` / `VerificationToken` (NextAuth standard)

**Catalog**
- `Category` (self-relation `parentId` for sub-categories, name, slug, image, seoTitle, seoDescription, sortOrder)
- `Brand` (name, slug, logo)
- `Industry` (name, slug, icon, image)
- `Tag` (name, slug)
- `Product` (name, sku, slug, categoryId, brandId, industries: many-to-many, tags: many-to-many, shortDescription, longDescription (rich text/MDX), specifications (JSON), features (string[]), materials, dimensions, weight, countryOfOrigin, stockStatus enum, unitPrice, moq, discountPercent, status: `DRAFT|PUBLISHED|ARCHIVED`, isFeatured, isNew, isBestSeller, sortOrder, seoTitle, seoDescription, metaKeywords, createdAt/updatedAt)
- `TierPrice` (productId, minQty, maxQty nullable, price, "contact sales" flag when price is null)
- `ProductImage` (productId, url, type: `MAIN|GALLERY|HOVER|BANNER|LIFESTYLE|PACKAGING|IMAGE_360`, sortOrder)
- `ProductAsset` (productId, url, type: `VIDEO|DATASHEET_PDF`)
- `ColorOption` / `BrandingOption` (productId, name, swatch/details) — printing area, packaging, delivery time live as structured fields on Product or a `ProductBrandingInfo` 1:1

**Quotes & Orders**
- `Quote` (id, quoteNumber, customerId, companyId, status: `PENDING|APPROVED|REJECTED|COMPLETED`, assignedSalesUserId, requiredDeliveryDate, notes, logoUrl, requirementFileUrl, totalEstimate, createdAt)
- `QuoteItem` (quoteId, productId, quantity, unitPriceSnapshot, notes)
- `Order` (id, orderNumber, quoteId (nullable, convert-from-quote), customerId, status, paymentStatus, deliveryStatus, totalAmount)
- `OrderItem` (orderId, productId, quantity, unitPrice)
- `Invoice` (orderId, invoiceNumber, pdfUrl, issuedAt)

**CRM**
- `Company` (name, industryId, country, city, website)
- `Customer` (userId nullable — guest quotes allowed, companyId, contactPerson, email, phone, addresses)
- `Address` (customerId, line1, line2, city, country)
- `CustomerNote` / `ActivityLog` (polymorphic: entityType, entityId, message, authorId, createdAt)

**Content**
- `BlogPost` (title, slug, categoryId, authorId, excerpt, content, featuredImage, seoTitle, seoDescription, status, publishedAt)
- `BlogCategory`
- `Testimonial` (name, company, role, quote, avatar, rating, sortOrder)
- `GalleryImage` (url, caption, category, sortOrder)
- `CmsSection` (page enum: `HOMEPAGE_HERO|ABOUT|FAQ|FOOTER|...`, JSON content — flexible content blocks so marketing can edit copy without redeploys)
- `FaqItem`

**System**
- `Setting` (singleton row or key-value: companyName, logo, whatsappNumber, smtpConfig, gaId, metaPixelId, gtmId, currency, taxRate, deliveryCharge, defaultLocale)

RBAC: `ADMIN` full access; `MANAGER` everything except user/settings management; `SALES` quotes/customers/orders only; `EDITOR` blog/CMS only. Enforce via a `lib/authz.ts` capability map checked in every Server Action, not just hidden UI.

---

## 4. Design System

**Tokens** (Tailwind config + CSS variables, dark-mode aware via `next-themes`):

```
--color-bg: #FFFFFF        (dark: #0A0A0A)
--color-surface: #FAFAFA   (dark: #141414)
--color-card: #FFFFFF      (dark: #1A1A1A)
--color-text-primary: #111111   (dark: #F5F5F5)
--color-text-secondary: #666666 (dark: #A3A3A3)
--color-border: #ECECEC    (dark: #262626)
--color-gold: #D4AF37
--color-gold-hover: #C69C2F
--radius-lg: 24px
```

- Fonts: `Playfair Display` (headings, via `next/font/google`) + `Inter` (body). Fluid type scale with `clamp()` so hero 72–84px degrades gracefully on mobile instead of a hard breakpoint jump.
- Buttons: black fill, white text, gold on hover-underline accent only for links — gold is never a large fill area (reads cheap at scale; used as jewelry, not paint).
- Shadows: soft, large-radius, low-opacity (`0 20px 60px -15px rgb(0 0 0 / 0.15)`), no hard drop shadows.
- Motion vocabulary (Framer Motion variants library in `/lib/motion.ts`): `fadeUp`, `scaleIn`, `staggerChildren`, `hoverLift`, `counterUp` (for stats), shared so every section composes the same 5–6 primitives instead of bespoke animation per component.
- Component audit against shadcn defaults: every primitive (Button, Card, Input, Dialog, Select) gets re-themed — 24px radius, no default shadcn blue focus rings (swap to gold focus ring), no default shadow tokens.

---

## 5. Public Site — Page-by-Page Notes

- **Mega Menu**: server-rendered category/industry tree (cached), client-side open state only. Avoid client-fetching the whole nav on every load.
- **PLP**: filters as URL search params (shareable, back-button-safe) — category, industry, brand, price range, sort. Infinite scroll via `useInfiniteQuery`-style cursor pagination on top of a Server Action, not client-side full fetch.
- **PDP**: image gallery with zoom (client component wrapping Cloudinary `next-cloudinary` transforms), tier-pricing table rendered from `TierPrice[]`, sticky "Add to Quote / Request Quote / WhatsApp" action rail on scroll.
- **Quote Basket**: persisted in a cookie-backed session (or localStorage + Zustand, synced to DB once a Quote is submitted) — no login required to build a basket; login/company details captured only at submission (quote form).
- **Quote Form**: RHF + Zod, file upload (logo, requirement doc) via signed Cloudinary upload, submits a Server Action that creates `Quote` + `QuoteItem[]`, sends confirmation email, and notifies assigned sales/admin.
- **WhatsApp**: `wa.me` deep links pre-filled with product name/SKU context, not a chat widget SDK (simpler, no third-party script weight) unless live chat is explicitly prioritized in a later phase.

---

## 6. Admin Panel Notes

- Dark sidebar shell, route-group `(admin)`, protected by NextAuth middleware checking role.
- Data tables: shared `<DataTable>` built on TanStack Table + server-side pagination/sorting/filtering (product/quote/customer lists will outgrow client-side tables fast).
- Product editor: multi-tab form (General / Pricing & MOQ / Images / Specifications / SEO) — one big form is a UX failure at this field count.
- Quote management: kanban-ish status board (Pending → Approved → Rejected/Completed) or filterable table with bulk status change, PDF generation, "convert to Order" action.
- CMS: block-based JSON editor for homepage sections rather than hardcoding homepage copy — marketing team edits without a deploy.
- Dashboard charts follow the `dataviz` skill for palette/consistency.

---

## 7. SEO & Performance

- Metadata via Next.js `generateMetadata` per route, dynamic OG images (`@vercel/og`) for products/blog.
- `schema.org` JSON-LD: `Organization`, `Product` (with `offers` as price range, not a buyable offer — mark `availability` appropriately since this isn't direct-purchase), `BreadcrumbList`, `Article` for blog.
- `sitemap.ts` / `robots.ts` route handlers, dynamic from DB (products, categories, blog).
- Image strategy: Cloudinary `f_auto,q_auto`, `next/image` with explicit `sizes`, LCP image (hero) preloaded, no client-fetched hero images.
- RSC-first fetch (no client-side waterfall for initial PLP/PDP render); client islands only for filters/gallery/basket.

---

## 8. Phased Roadmap

**Phase 0 — Foundation (Week 1)**
Repo scaffold, Tailwind + design tokens, shadcn init + retheme, Prisma schema v1 + migrations, NextAuth setup, base layouts (public + admin shells), CI (lint/typecheck/build).

**Phase 1 — Design System & Component Library (Week 2)**
Typography, color tokens, Button/Card/Input/Dialog re-theme, motion primitives library, dark/light mode toggle, mega-menu shell, footer.

**Phase 2 — Catalog Core (Weeks 3–4)**
Category/Brand/Industry models + admin CRUD, Product model + admin CRUD (all fields, tabs, Cloudinary image upload), PLP with filters/sort/infinite scroll, PDP with gallery/tier-pricing/specs.

**Phase 3 — Quote System (Week 5)**
Quote Basket (client state + persistence), Quote Form (RHF+Zod, file upload), Server Action to create Quote, email notifications, Admin Quote Management (list, detail, status, assign sales, PDF export).

**Phase 4 — Homepage & Marketing Pages (Week 6)**
Hero, trusted companies, categories, featured products, corporate solutions, industries served, testimonials, stats (counter animation), gallery, CTA — About, Gallery, Contact, Corporate Solutions pages.

**Phase 5 — Blog & CMS (Week 7)**
Blog CRUD + public blog/article pages, homepage CMS block editor, testimonials/FAQ CMS, Settings page (company info, SMTP, analytics IDs, currency/tax/delivery).

**Phase 6 — Customers, Orders, RBAC (Week 8)**
Customer/Company profiles + admin views, Quote→Order conversion, Invoice generation, role-based access enforcement across all admin actions.

**Phase 7 — i18n / Arabic + RTL (Week 9)**
`next-intl` wiring, Arabic translations, RTL layout QA across every page (mega-menu, PDP action rail, forms, admin — public site is priority; admin can stay English-only if scope needs trimming).

**Phase 8 — SEO, Analytics, Extra Features (Week 10)**
Structured data, sitemap/robots, GA/GTM/Meta Pixel wiring, Wishlist, Compare Products, AI product search (start as enhanced Postgres full-text + query re-ranking, not a full RAG system unless justified).

**Phase 9 — Performance, QA, Launch Hardening (Weeks 11–12)**
Lighthouse pass (95+ target), image audit, bundle analysis, accessibility pass (contrast, focus states, keyboard nav — gold-on-white and black buttons need real contrast checks, not assumed), rate limiting on public mutations (quote submission, contact form), security review (CSRF via Server Actions' built-in protections, input sanitization, RBAC re-audit), staging → production deploy.

*Total: ~12 weeks for a single senior full-stack dev at full-time pace; compress with parallel workstreams (design system vs. backend/schema can start simultaneously) if more than one engineer.*

---

## 9. Explicit Scope Calls (flag if wrong)

- **No payment processing** — this is quote-to-human-sales, not checkout. If a "pay deposit online" flow is ever needed, that's a distinct future phase (Stripe).
- **360° product view and video**: treated as asset *display* (Cloudinary-hosted files embedded), not a custom 3D viewer build — full 3D config viewer is out of scope unless specified.
- **CRM/ERP integration**: spec'd as a feature but no target system named (Salesforce? Zoho? SAP?) — left as a Phase 10+ integration point with a clean `Order`/`Customer` schema, not built speculatively.
- **AI Gift Recommendation**: Phase 8, simple rule-based (industry + budget + occasion → filtered product set) first; LLM-based recommendation layered on later once there's real product/order data to ground it in.
- **Multi-currency**: schema supports it (`currency` on Settings + price fields), but a single base currency (AED) at launch with USD as a display-only conversion (static or cached FX rate) rather than full multi-currency transactions.

---

## 10. Immediate Next Steps

1. Confirm scope calls in §9.
2. `create-next-app` scaffold + Tailwind/shadcn/Prisma install (Phase 0).
3. Draft full `schema.prisma` from §3 for review before generating migrations.
4. Build design tokens + re-themed shadcn primitives as a visual checkpoint before any full pages are built — get sign-off on "does this feel like the brands referenced" early, since that's the highest-risk/most subjective part of the project.
