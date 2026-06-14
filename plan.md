# Plan: Make Prosthetics Hero Fully Functional with Supabase Backend

## Summary
Wire all forms to Supabase, add missing pages, fix dead links, add product detail routes, 404 page, and page titles. One new dependency: `@supabase/supabase-js`.

---

## New Dependency
- `@supabase/supabase-js` — Supabase JS client for database inserts

## Environment Variables (`.env.local`)
```
VITE_SUPABASE_URL=<user's project URL>
VITE_SUPABASE_ANON_KEY=<user's anon key>
```

---

## Database Schema (SQL migration)

User runs this in Supabase SQL Editor:

```sql
-- 1. Support tickets
create table support_tickets (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  category text not null default 'general',
  message text not null,
  created_at timestamptz default now()
);

-- 2. Fitting requests
create table fitting_requests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text not null,
  city text not null,
  product_interest text not null,
  message text,
  created_at timestamptz default now()
);

-- 3. Product inquiries
create table product_inquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  product_slug text not null,
  message text,
  created_at timestamptz default now()
);

-- 4. Newsletter signups
create table newsletter_signups (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  created_at timestamptz default now()
);

-- RLS: allow anonymous inserts (no auth)
alter table support_tickets enable row level security;
alter table fitting_requests enable row level security;
alter table product_inquiries enable row level security;
alter table newsletter_signups enable row level security;

create policy "Allow anonymous inserts" on support_tickets for insert with check (true);
create policy "Allow anonymous inserts" on fitting_requests for insert with check (true);
create policy "Allow anonymous inserts" on product_inquiries for insert with check (true);
create policy "Allow anonymous inserts" on newsletter_signups for insert with check (true);
```

---

## Files to Create

| File | Purpose |
|---|---|
| `src/lib/supabase.ts` | Supabase client init (reads `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) |
| `src/data/products.ts` | Shared product data array with slugs, specs, full descriptions |
| `src/pages/ProductDetail.tsx` | Individual product page: specs, price, "Inquire" form → `product_inquiries` table |
| `src/pages/Fitting.tsx` | Fitting request form (name, email, phone, city, product dropdown, message) → `fitting_requests` table |
| `src/pages/NotFound.tsx` | Styled 404 with "Go home" button |
| `supabase/schema.sql` | SQL migration for user to copy-paste into Supabase dashboard |

## Files to Modify

| File | Change |
|---|---|
| `src/App.tsx` | Add `/fitting`, `/products/:id`, `*` routes + page titles via `useEffect` |
| `src/pages/Home.tsx` | "Try a free fitting" CTA → `/fitting` |
| `src/pages/Products.tsx` | Import shared data, "Learn more" → `/products/{slug}` |
| `src/pages/Support.tsx` | useState for all fields, validation, insert into `support_tickets`, success/error state |
| `src/components/Footer.tsx` | `<a>` → `<Link>` + inline newsletter signup form → `newsletter_signups` table |

---

## Detailed Changes

### 1. `src/lib/supabase.ts` (new)
- Import `createClient` from `@supabase/supabase-js`
- Read `import.meta.env.VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Export singleton `supabase` client

### 2. `src/data/products.ts` (new)
- Export `PRODUCTS` array with: `slug`, `name`, `description`, `price`, `specs` (string[]), `shortDescription`
- Slugs: `everyday-flex`, `active-grip`, `junior-fit`, `custom-pro`
- Move existing product data from `Products.tsx` here, enriched with specs

### 3. `src/pages/Fitting.tsx` (new)
- Form fields: name, email, phone, city, product_interest (dropdown from PRODUCTS), message
- `useState` for each field + `isSubmitting` + `submitted` + `error`
- On submit: validate required fields → `supabase.from('fitting_requests').insert(...)` → show success toast
- Accept `?product=` query param to pre-select dropdown (linked from ProductDetail)
- Page title: "Book a Fitting — Prosthetics Hero"

### 4. `src/pages/ProductDetail.tsx` (new)
- Reads `:id` param, looks up product from `PRODUCTS` by slug
- Renders: product name, full description, specs list, price
- "Book a fitting" CTA → `/fitting?product={slug}`
- "Ask a question" inline form: name, email, message → inserts into `product_inquiries`
- 404-style fallback if slug doesn't match
- Page title: "{product.name} — Prosthetics Hero"

### 5. `src/pages/Support.tsx` (modify)
- `useState` for name, email, category, message
- `isSubmitting`, `submitted`, `error` state
- Validate: name required, email valid format, message required
- On submit: `supabase.from('support_tickets').insert(...)` → success state
- Make email a `mailto:` link, phone a `tel:` link in contact info cards

### 6. `src/components/Footer.tsx` (modify)
- Replace `<a href={link.to}>` with `<Link to={link.to}>` for SPA navigation
- Add newsletter signup: small inline form with email input + submit button
- On submit: `supabase.from('newsletter_signups').insert({ email })` → "Thanks!" message
- Handle duplicate email gracefully (show "You're already subscribed!")

### 7. `src/pages/Home.tsx` (modify)
- "Try a free fitting" Button href → `/fitting`

### 8. `src/pages/Products.tsx` (modify)
- Import `PRODUCTS` from `src/data/products.ts`
- Remove local `PRODUCTS` array
- "Learn more" Button href → `/products/{product.slug}`

### 9. `src/App.tsx` (modify)
- Add routes: `/fitting`, `/products/:id`, `*`
- Wrap all non-Home routes in `PageLayout`
- Add page title `useEffect` pattern (or use a small `usePageTitle` hook)

---

## Form → Table Mapping

| Form | Route | Supabase Table | Fields |
|---|---|---|---|
| Support ticket | `/support` | `support_tickets` | name, email, category, message |
| Fitting request | `/fitting` | `fitting_requests` | name, email, phone, city, product_interest, message |
| Product inquiry | `/products/:id` | `product_inquiries` | name, email, product_slug, message |
| Newsletter | Footer (all pages) | `newsletter_signups` | email |

---

## UX Patterns (consistent across all forms)

- Fields use `useState` + `onChange` controlled inputs
- Submit button shows "Submitting..." spinner while in-flight, disabled
- On success: green confirmation message, form resets
- On error: red message with Supabase error detail
- Basic validation before submit (required fields, email regex)
- All forms call `e.preventDefault()` then insert via Supabase client

---

## Verification

1. `npm run build` — compiles with no errors
2. `npm run lint` — passes
3. Visit `/` — "Try a free fitting" navigates to `/fitting`
4. Visit `/fitting` — form submits to `fitting_requests` table, shows success
5. Visit `/products` — "Learn more" navigates to `/products/everyday-flex` etc.
6. Visit `/products/everyday-flex` — product detail renders, "Book a fitting" links to `/fitting?product=everyday-flex`, inquiry form submits to `product_inquiries`
7. Visit `/support` — form submits to `support_tickets`, contact info is clickable
8. Footer newsletter signup submits to `newsletter_signups`
9. Footer links use SPA navigation (no full reload)
10. Visit `/nonexistent` — 404 page renders
11. Browser tab title updates per page
