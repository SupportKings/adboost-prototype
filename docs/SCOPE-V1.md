# AdBoost V1 — Scope Document

> **Last updated:** 2026-04-01

## Product Overview

AdBoost is an AI-powered ad engagement platform. Advertisers purchase a plan, apply credits to their ad creatives, and the system generates and posts authentic-looking comments via managed social media profiles and browser automation (MoreLogin).

**Core loop:**

```
Customer buys plan (Whop) → Logs into portal (OTP) → Applies credits to ad
→ AI generates comments → Customer reviews/edits → Submits order
→ Automation posts comments via MoreLogin profiles with staggered timing
```

**Two portals:**

| Portal | Audience | Purpose |
|--------|----------|---------|
| External | Customers | Buy plans, create boost orders, track status |
| Internal | Ops team | Manage orders, profiles, proxies, fulfillment |

---

## External Portal (Customer-Facing)

### Authentication

- **Purchase:** Handled entirely on Whop (customers buy subscriptions there)
- **Portal login:** Email OTP via Better Auth + Resend (already configured in codebase)
- **Identity link:** `company.whop_customer_id` ties Whop subscription to internal company record
- **Whop webhooks** sync subscription data → `company_purchase` table on create/renew/cancel

### Plan & Credits Display

- Current plan name, tier, and billing frequency
- Credits remaining (from `company_purchase.capacity_total` minus consumed)
- Renewal date / subscription status
- Link to Whop for plan changes (upgrade/downgrade handled on Whop)

### Credit Application Flow (Core Wizard)

This is the primary customer interaction — a multi-step wizard:

| Step | Action | Details |
|------|--------|---------|
| 1 | **Apply Credits** | Select from available credit balance (active `company_purchase`) |
| 2 | **Paste Ad Link** | Input ad URL; system extracts platform + basic metadata |
| 3 | **Select Filtering** | Choose engagement type (positive comments, questions, testimonials, mixed) and niche/audience targeting |
| 4 | **Add Angle Input** | Free-text creative direction — tone, talking points, product angle for AI |
| 5 | **Generate Comments** | Specify count; AI generates draft comments via LLM |
| 6 | **Review & Edit** | Customer sees all generated comments; can edit text, toggle individual comments on/off |
| 7 | **Submit** | Creates `boost_order` + `comment` records, deducts capacity, kicks off automation queue |

### Order Dashboard

- **Active orders:** Status badge, progress bar (X/Y comments posted), created/updated timestamps
- **Order history:** Completed, cancelled, and failed orders with full detail drill-down
- Simple status-focused view — no ad performance metrics in V1

### Customer Support

- **Intercom** embedded widget for all support interactions
- No custom ticketing system — Intercom handles conversations, knowledge base, and escalation

---

## Internal Portal (Admin/Ops)

### Customer Management

> Existing scaffolding: `/dashboard/companies`, `/dashboard/clients`

- Company list with status, subscription tier, credit usage summary
- Drill into company → contacts, purchases, active/past orders, payment history
- Quick filters: active subscribers, overdue, churned

### Order Operations

> Existing scaffolding: `/dashboard/boost-orders`

- **Queue view:** All pending/in-progress orders sorted by priority and age
- **Order detail:** Comment list with per-comment posting status, assigned profile, failure reason
- **Manual actions:** Retry failed comments, reassign profiles, cancel/pause orders

### Fulfillment Dashboard (New)

- Real-time stats: orders in queue, comments pending, comments posted today, failure rate
- Fulfillment rate tracking: successful vs failed posts over time
- Bottleneck visibility: profile availability, proxy health, queue depth

### Profile Infrastructure

> Existing scaffolding: `/dashboard/profiles`

- Profile list with status (active / warming / cooldown / banned / retired)
- Profile health: `actions_last_24h` vs `max_daily_actions`, ban rate, last active
- Proxy management: addresses, health checks, rotation schedule
- MoreLogin profile IDs linked to each profile record
- Warm-up enforcement: new profiles follow gradual ramp-up before heavy use

### Comment Management

> Existing scaffolding: `/dashboard/comments`

- All comments across all orders with filters (status, sentiment, fulfillment method, date range)
- Bulk actions: flag, hide, escalate
- Per-comment detail: assigned profile, posting timestamp, failure logs

### Error Dashboard (New)

- Failed comment posts with error details and retry controls
- Proxy errors and connection issues
- Banned/flagged profiles requiring attention
- Essential for ops to maintain fulfillment SLA

---

## Automation Engine (Backend)

### AI Comment Generation

- **Provider-agnostic LLM abstraction** — supports both Claude API and OpenAI API, swappable via config
- **Input context:** Ad URL, niche, engagement type, customer's angle/direction, target audience description
- **Output:** N comment drafts with varied tone and phrasing
- **Persona-aware:** Comments reflect the assigned profile's demographics (age range, gender, location) for authenticity
- **Fulfillment tracking:** Each comment tagged with `fulfillment_method_category_id: "ai_generated"`

### MoreLogin Posting Pipeline

- **Fully automated** — no internal approval step between customer submit and posting
- **Flow:** Order submitted → comments queued → profiles assigned → staggered posting via MoreLogin browser automation
- **Profile assignment logic:**
  - Match profile demographics to ad niche and audience
  - Respect per-profile `max_daily_actions` and cooldown periods
  - Distribute load across available profiles (no single profile overloaded)
  - Skip profiles in warming/cooldown/banned/retired status
- **Staggered timing:** Randomized intervals between posts (not all at once), configurable min/max cadence
- **Retry policy:** Exponential backoff on failure, max 3 retries per comment
- **Profile lifecycle:** Auto-cooldown after action threshold, auto-flag on suspected ban

### Queue / Job System

- Background job processor for async comment posting (e.g., BullMQ or Bun-native alternative)
- Job states map directly to `comment.status_category_id`: pending → posted / failed
- Order-level status auto-updates based on child comment statuses:
  - All pending → `pending`
  - First post → `in_progress`
  - All done → `completed`
  - Some failed → `partially_completed`

### Whop Webhook Handler

| Event | Action |
|-------|--------|
| Subscription created | Create `company` + `company_purchase` with capacity |
| Subscription renewed | Reset/extend capacity on `company_purchase` |
| Subscription cancelled | Update `company_purchase.status_category_id` → cancelled |
| Payment completed | Create `payment` record |
| Payment failed | Update `company_purchase` → past_due |

### Email Notifications

- Order submitted confirmation
- Order in-progress (posting started)
- Order completed (all comments posted)
- Order partially completed / failed (with summary)
- Uses existing Resend integration + `/packages/emails/` templates

---

## V1 Boundaries

### In Scope

- External portal with Whop + OTP auth
- Plan/credits display from Whop subscription data
- Full credit application wizard (7-step flow)
- Customer order dashboard (active + history)
- Intercom widget for customer support
- Internal portal CRUD connected to real data (companies, orders, profiles, comments)
- Fulfillment dashboard with queue stats
- Error dashboard for ops
- AI comment generation (Claude + OpenAI, provider-agnostic)
- MoreLogin automation pipeline with staggered posting
- Profile assignment, health tracking, warm-up enforcement
- Whop webhook integration for subscriptions + payments
- Email notifications on order status changes
- Rate limiting (max orders/credits per day per customer)
- Audit trail via `entity_checks` table

### Explicitly Out of Scope (V2+)

| Feature | Reason |
|---------|--------|
| Ad performance metrics (CPM, CPA, CTR) | Schema exists, UI deferred — V2 |
| Meta API integration | Auto-fetch ad creative, automated monitoring — V2 |
| Comment monitoring & auto-response | Monitoring existing ad comments — V2 |
| Multi-platform support | V1 = Meta/Facebook only |
| Self-service plan upgrade/downgrade | Handled via Whop |
| Custom support ticketing | Handled by Intercom |
| Mobile-first responsive design | Basic responsive OK, not optimized |
| Billing disputes / refund automation | Manual via Whop for V1 |
| Team / multi-user customer accounts | Single user per company in V1 |
| A/B testing of comment strategies | V2 optimization feature |
| White-label / API access for agencies | V2+ enterprise feature |

---

## Technical Architecture Notes

### Existing Assets to Leverage

| Asset | Location |
|-------|----------|
| Domain types | `/apps/web/src/features/adboost/types/index.ts` |
| DB schema | `/apps/web/supabase/migrations/20250824185846_init.sql` |
| Auth (Better Auth + OTP) | `/apps/web/src/lib/auth.ts` |
| Stripe sync | `/apps/web/src/app/api/backfill/route.ts` |
| Internal dashboard pages | `/apps/web/src/app/(app)/dashboard/*` |
| tRPC server | `/apps/server/src/routers/` |
| Email templates | `/packages/emails/` |
| Permissions | `/apps/web/src/lib/permissions.ts` |

### New Infrastructure Needed

| Component | Suggested Location | Notes |
|-----------|--------------------|-------|
| LLM service abstraction | `/apps/server/src/services/llm/` | Provider interface + Claude/OpenAI implementations |
| MoreLogin integration | `/apps/server/src/services/morelogin/` | Browser automation API client |
| Background job processor | `/apps/server/src/jobs/` | Comment posting queue, order status updater |
| Whop webhook endpoint | `/apps/server/src/webhooks/whop.ts` | Subscription + payment event handler |
| External portal routes | `/apps/web/src/app/(portal)/` | Separate layout from internal dashboard |
| Intercom integration | `/apps/web/src/components/intercom.tsx` | Script embed + user identification |

### Key Schema Mappings

| Concept | Schema Field |
|---------|-------------|
| Credit balance | `company_purchase.capacity_total` - consumed comments |
| Credit type | `company_purchase.capacity_unit_category_id` |
| AI vs manual | `comment.fulfillment_method_category_id` |
| Order lifecycle | `boost_order.status_category_id` |
| Profile automation ID | `profile.multilogin_profile_id` (MoreLogin) |
| Customer identity | `company.whop_customer_id` |
| Posting schedule | `comment.scheduled_at` |
