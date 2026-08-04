# Documentation Plan — Murdoch's SRM

> **Purpose of this file:** This is a *planning document*, not the documentation itself. It defines the structure, scope, conventions, and per-section content outlines for the end-user documentation that will eventually replace / expand [Breakdown.md](Breakdown.md). Anyone (human or AI) picking this up should be able to write each documentation page directly from the outlines below without needing to re-discover the app.

---

## 1. Audience & Scope

There are **two distinct audiences** — the docs must clearly separate them.

| Audience | Who | Access | Where they log in |
|---|---|---|---|
| **Employee** (Murdoch's staff) | Purchasing, buyers, specialists, softside team, admins | ADFS SSO — "Employee Login" link at the bottom of the login page | Full dashboard, all vendors, all products |
| **Vendor** (external) | Vendor owners, primary contacts, editors, basic users | Local account (email/password), invited via onboarding email | Vendor portal — only their own record & products |

Role model reference: [account/groups.py](account/groups.py), [account/models.py](account/models.py). Groups: `Admin`, `Employee`, `Murdochs: <dept>`, `Vendor`, `Vendor: Owner`, `Vendor: Primary`, `Vendor: Editor`, `Vendor: Basic`.

**Scope of v1 documentation:** the Employee experience end-to-end (matching what [Breakdown.md](Breakdown.md) started). Vendor-side docs are a follow-up deliverable (see §10 Gaps).

---

## 2. Documentation Conventions

Every documentation page should follow the same shape so readers know what to expect.

### 2.1 Page structure (template)

```
# <Feature Name>

**Who uses it:** <role(s)>
**Where it lives:** <breadcrumb path from dashboard>
**Prerequisites:** <what state the vendor/order must be in>

## What this page does
1–3 sentences of plain-English purpose.

## Walkthrough
Numbered steps, one action per step. Each step that has a screenshot inlines it directly under the step:
![Alt text describing what the reader should see](docs/img/<file>.png)

## Field reference
Table of every input/column on the screen with meaning, source-of-truth (Dynamics? local?), and validation notes.

## Status / state transitions (if applicable)
Small state diagram or ordered list.

## Common issues
Bullet list of known gotchas + how to resolve.

## Related pages
Cross-links to other docs.
```

### 2.2 Terminology (use these exact terms consistently)

| Term | Meaning |
|---|---|
| **PPL** | Product Portal List — a hardgoods order/project holding a batch of new products from one vendor for one delivery date. Model: `hardgoods.Order`. |
| **Order** (softgoods) | A softgoods project. Model: `softgoods.Order`. Distinct from hardgoods `Order`. |
| **Product** | An individual line item inside a PPL/order. Model: `hardgoods.Product` or `softgoods.Product`. |
| **Vendor** | The supplier company. Model: `vendor.Vendor` (linked to `purchasing.Vendor` for Dynamics identity). |
| **Vendor Contact** | A person at the vendor with a portal user account. |
| **Buyer** | Murdoch's employee assigned as decision-maker on a PPL. |
| **Specialist** | Murdoch's employee who QAs vendor submissions before they reach the buyer. |
| **Import** | The push of finalized products from SRM to Dynamics 365 F&O via the integration gateway. Hardgoods: `hardgoods.dynamics_upload_products`. Softgoods: async Pimberly stream. |
| **Stocking table** | Per-store min/max/stocked/season-code grid for each finalized hardgoods item. Model: `hardgoods.StockingTable`. |
| **MAP holiday** | Manufacturer-Approved-Price holiday window. Model: `vendor.VendorMapHoliday`. |

### 2.3 Screenshot naming & storage

- **Directory:** `docs/img/` (create new — none exist today).
- **Naming:** `<area>-<slug>.png`, lowercase, hyphens only. Numbering is fine for sequential flows: `hg-01-portal.png`, `hg-02-new-project.png`, etc.
- **Redaction:** blur real vendor IDs, real dollar amounts, real employee emails in every screenshot.
- **Resolution:** 1440-wide viewport minimum; PNG; annotate with a red rounded rectangle around the UI element being described.
- **Alt text:** every image must have descriptive alt text — never "Screenshot 1".

### 2.4 Callout convention

Use blockquote prefixes for callouts so they render everywhere:

- `> **Note:**` — informational
- `> **Tip:**` — optional/best practice
- `> **Warning:**` — data-impacting; read before clicking
- `> **Dynamics:**` — behavior that pushes to or reads from Dynamics 365 F&O

### 2.5 File / route linking

When a doc paragraph references a code path, link it as workspace-relative markdown (matches how this plan links things). Docs are not code comments — only link when it genuinely helps an internal reader (e.g., an admin debugging). Public-facing docs should avoid code links.

---

## 3. Deliverables & File Layout

Proposed final structure. `docs/` is a new top-level folder; nothing there today.

```
docs/
├── README.md                          # Landing page + TOC
├── 00-getting-started/
│   ├── 01-employee-login.md
│   ├── 02-dashboard-tour.md
│   └── 03-roles-and-permissions.md
├── 10-vendor-management/
│   ├── 01-vendor-list.md
│   ├── 02-vendor-details-overview.md
│   ├── 03-company-profile.md
│   ├── 04-contacts.md
│   ├── 05-addresses.md
│   ├── 06-order-details.md
│   ├── 07-payment-terms.md
│   ├── 08-rebates.md
│   ├── 09-defective-and-new-stores.md
│   ├── 10-special-orders.md
│   ├── 11-import-only.md
│   ├── 12-marketing-coop-map-discounts.md
│   ├── 13-documents.md
│   ├── 14-notify-and-deactivate.md
│   └── 15-onboarding-a-new-vendor.md
├── 20-hardgoods/
│   ├── 01-portal-overview.md
│   ├── 02-start-a-new-ppl.md
│   ├── 03-order-details-page.md
│   ├── 04-vendor-collection-what-the-vendor-sees.md
│   ├── 05-specialist-qa.md
│   ├── 06-buyer-collection.md
│   ├── 07-import-to-dynamics.md
│   ├── 08-stocking-table.md
│   ├── 09-completion-and-reopening.md
│   └── 10-status-reference.md
├── 30-softgoods/
│   ├── 01-portal-overview.md
│   ├── 02-start-a-new-order.md
│   ├── 03-order-details-page.md
│   ├── 04-vendor-collection-attribute-grid.md
│   ├── 05-employee-qa.md
│   ├── 06-import-to-pimberly.md
│   ├── 07-completion.md
│   └── 08-status-reference.md
├── 40-management/
│   ├── 01-map-holiday-manager.md
│   ├── 02-helpful-links.md
│   └── 03-notifications-inbox.md
├── 50-admin/
│   ├── 01-user-management.md
│   ├── 02-error-log.md
│   ├── 03-background-jobs-and-scheduler.md
│   └── 04-dynamics-mode-and-config.md
└── img/
    └── <screenshots>
```

Renumber freely; the numeric prefixes just enforce sidebar order in most static-site generators.

---

## 4. Master Table of Contents (Reader View)

This is what the eventual `docs/README.md` landing page should present:

1. **Getting Started**
   1. Employee login
   2. Dashboard tour
   3. Roles & permissions
2. **Vendor Management** (11 detail tabs + notify/deactivate + onboarding)
3. **Hardgoods** (portal → PPL → collection → QA → buyer → import → stocking → complete)
4. **Softgoods** (portal → order → collection → QA → import → complete)
5. **Management Tools** (MAP holidays, helpful links, notifications)
6. **Admin** (users, error log, background jobs, Dynamics config)

---

## 5. Per-Section Content Outlines

Each subsection below is what the writer needs to know / cover. Screenshot placeholders reuse the names already in [Breakdown.md](Breakdown.md) where they existed, and add new ones where needed.

### 5.1 Getting Started

#### 5.1.1 Employee Login (`00-getting-started/01-employee-login.md`)
- Where: `/accounts/login/` (verify route in [account/urls.py](account/urls.py)).
- Show the login page with the **Employee Login** link at the bottom highlighted.
- Explain: employees use ADFS SSO — no password stored locally. Vendors use the top form.
- Callout: what happens on first login (auto-provisioning via `django_auth_adfs`, group assignment from AD via [account/signals.py](account/signals.py)).
- Screenshots: `login-page.png`, `login-employee-link-highlight.png`.

#### 5.1.2 Dashboard Tour (`00-getting-started/02-dashboard-tour.md`)
- Where: `/` after login.
- Enumerate every tile with numbered callouts on ONE annotated screenshot:
  1. Vendor Information tab
  2. Product Information tab (Hardgoods + Softgoods portal cards)
  3. Holiday Manager tab
  4. Helpful Information tab
  5. Notifications tab
- For each, one-paragraph "what it does" + link to its own doc page.
- Screenshot: `dashboard.png` (annotated, 5 callouts).

#### 5.1.3 Roles & Permissions (`00-getting-started/03-roles-and-permissions.md`)
- Table of all groups (see §1) with a plain-English description of what each can do.
- Which pages/actions require Admin.
- How to request a role change (contact IT / admin).
- No screenshots required.

---

### 5.2 Vendor Management

The employee sees a **vendor list** on the Vendor Information tab; clicking a row opens **Vendor Details** with a tab strip. Each tab gets its own doc page because each has meaningful field-level detail.

For every tab page, use this outline:

- **What this tab captures** (business meaning, not just field names)
- **Who can edit** (employee only? vendor + employee?)
- **Where it maps to in Dynamics** (if applicable) — flag fields that push to F&O
- **Field reference table** — for every input: label, type, required?, source, notes
- **How to save / cancel** (does it need approval? does it fire a notification?)
- **Screenshot** with the tab active

#### 5.2.1 Vendor List (`10-vendor-management/01-vendor-list.md`)
- Columns visible, search, filter, sort behavior.
- "Add Vendor" CTA → links to onboarding doc (§5.2.15).
- Screenshot: vendor-list.png (new — not yet in Breakdown.md).

#### 5.2.2 Vendor Details — Overview (`.../02-vendor-details-overview.md`)
- The tab strip anatomy (Company Profile, Contacts, Addresses, Order Details, Payment Terms, Rebates, Defective/New Stores, Special Orders, Import Only, Marketing, Documents).
- The action button row (Notify Vendor, Deactivate — see §5.2.14).
- Screenshots: `vendor_details.png`, `vendor_functionality.png` (both referenced in [Breakdown.md](Breakdown.md)).

#### 5.2.3–5.2.13 Detail tabs
One page per tab. Screenshots referenced in [Breakdown.md](Breakdown.md):
- `company_profile.png` — legal name, DBA, tax IDs, W-9 upload status
- `vendor_contacts.png` — contact list, role assignment, invite/re-invite flow
- `vendor_addresses.png` — remit-to, ship-from, returns; how many can be marked default
- `order_details.png` — routing, ship methods, lead times
- `payment_terms.png` — terms code, discount %, discount days, net days
- `rebates.png` — rebate program tiers and conditions
- `defective-newstores.png` — allowance %/policy for defective returns and new store openings (Breakdown.md filename kept as-is; consider renaming to `defective-and-new-stores.png` for clarity)
- `specialorders.png` — special-order handling flags
- `marketing.png` — MUST cover the three sub-forms (Co-op, MAP Policy, Employee Discounts) since they share this tab. One screenshot with a legend, or three separate ones (`marketing-coop.png`, `marketing-map.png`, `marketing-discounts.png`)
- `documents.png` — required documents grid, upload/download, expiration flags

For every tab: identify which fields the **vendor** sees on their own portal vs employee-only fields — this is critical and Breakdown.md does not mention it.

#### 5.2.14 Notify & Deactivate (`.../14-notify-and-deactivate.md`)
- "Notify vendor of changes" — what template email fires, who receives it, what state does the vendor record enter (creates a `VendorNotification` — see §5.5.3).
- "Deactivate vendor" — reversible? What breaks (existing PPLs, active users)?
- Warning callout about deactivation side-effects.
- Screenshot: `vendor_functionality.png` (or a dedicated `notify-modal.png`).

#### 5.2.15 Onboarding a New Vendor (`.../15-onboarding-a-new-vendor.md`)
- Not in Breakdown.md but a critical gap.
- Cover: creating the vendor stub, sending the invitation email, the multi-step vendor onboarding wizard (steps 1–4), employee QA + approval, promotion to active status.
- Reference: `vendor.onboarding_prefill`, `vendor.onboarding_submit`.
- Screenshots: `onboarding-stub-create.png`, `onboarding-invite-email.png`, `onboarding-step-1.png` … `onboarding-approval.png`.

---

### 5.3 Hardgoods (PPL) Flow

This is the largest section. Breakdown.md walks through it as 13 steps; expand each into its own page with vendor-facing context.

#### 5.3.1 Portal Overview (`20-hardgoods/01-portal-overview.md`)
- Table columns (Vendor, PPL #, Status, Buyer, First Delivery, Product Count, Last Update).
- Status pill legend (see §5.3.10).
- Filters (status, buyer, vendor), search, sort.
- "Start New Project" CTA.
- Screenshot: `hg-01-portal.png` (Breakdown.md: `hg-1.png`).

#### 5.3.2 Start a New PPL (`.../02-start-a-new-ppl.md`)
Two-substep flow — cover both:
1. **Select vendor + contact person** — the contact will receive the collection notification. Screenshot: `hg-02-contact.png` (Breakdown.md: `hg-2.png`).
2. **Fill PPL header + product rows** — buyer, first delivery date, subclass, MPN list (paste-able). Explain MPN validation (dedup, format). Screenshot: `hg-03-create.png` (Breakdown.md: `hg-3.png`).

Warning callout: MPNs cannot be edited after PPL creation — vendor must re-open a new PPL if wrong.

#### 5.3.3 Order Details Page (`.../03-order-details-page.md`)
- Anatomy of the details page: header (vendor, buyer, status), product grid, action bar.
- What changes per status — this page IS the state machine viewer.
- "View product images" side-note from Breakdown.md — expand into its own subsection with `hg-images.png`.
- Screenshot: `hg-04-details-with-vendor.png` (Breakdown.md: `hg-4.png`).

#### 5.3.4 Vendor Collection — What the Vendor Sees (`.../04-vendor-collection-what-the-vendor-sees.md`)
- Not deeply covered in Breakdown.md.
- Show a screenshot from the vendor's view so employees understand what they're waiting on.
- Field reference for vendor-editable columns (cost, MSRP, MAP, weight, dimensions, image uploads, attribute dropdowns).
- Notification triggered when vendor submits.
- Screenshot: `hg-05-vendor-form.png` (Breakdown.md: `hg-5.png`), `hg-06-details-vendor-done.png` (Breakdown.md: `hg-6.png`).

#### 5.3.5 Specialist QA (`.../05-specialist-qa.md`)
- Breakdown.md step 7 was placeholder — write it out fully.
- What the specialist reviews (data completeness, image quality, categorization).
- Approve → moves to buyer. Reject → sends vendor a `VendorNotification` update request.
- Screenshot: `hg-07-specialist-qa.png` (Breakdown.md: `hg-7.png`).

#### 5.3.6 Buyer Collection (`.../06-buyer-collection.md`)
- Fields the buyer fills: brand, item status, retail price, routing, UOM, season code (**future**: see below).
- Reference: [hardgoods.views.ppl_buyer_collection](hardgoods/views.py) — dropdowns hydrated from Fabric SQL views (`vw_vendorroute`, `vw_unitofmeasure`, `vw_seasoncode`).
- Screenshot: `hg-08-buyer-form.png` (Breakdown.md: `hg-8.png`).

> **Note:** Per [plan.md](plan.md), season-code selection is scheduled to move out of buyer collection and into the stocking table. When that ships, this doc must be updated: remove the season-code field from this page and add it to §5.3.8.

#### 5.3.7 Import to Dynamics (`.../07-import-to-dynamics.md`)
- What "Import" does: kicks off `hardgoods.dynamics_upload_products.upload_products_to_dynamics()`, then `dynamics_check_products.check_product_creation()` polls the integration gateway.
- Concurrency: guarded by `hardgoods.models.JobLock` (`select_for_update()` inside `transaction.atomic()`).
- `ProductStaging.status` values the UI displays during polling.
- Callout: this is asynchronous — the UI shows per-product status; do not refresh-spam or start a second import for the same PPL.
- Screenshot: `hg-09-importing.png` (Breakdown.md: `hg-9.png`).

#### 5.3.8 Stocking Table (`.../08-stocking-table.md`)
- Access: available once all products have Dynamics item IDs.
- Grid: one row per store; columns min, max, stocked, season code (post-refactor).
- Toolbar mass-edit: store/region multi-select, apply-to-selection buttons.
- Reference the pending redesign in [plan.md](plan.md) — the doc should describe the **final** intended layout (tabs by item ID, table below re-loads per tab), not the current pre-refactor layout.
- Screenshots: `hg-10-stocking-entry.png` (Breakdown.md: `hg-10.png`), `hg-11-stocking-mass-edit.png` (Breakdown.md: `hg-11.png`).

#### 5.3.9 Completion & Reopening (`.../09-completion-and-reopening.md`)
- What "completed" status means (locked from edits, still readable).
- Whether/how to reopen (admin-only?).
- Where a completed PPL appears in reports.

#### 5.3.10 Status Reference (`.../10-status-reference.md`)
Full state diagram for `hardgoods.Order.status`:

```
new → with_vendor → with_specialist → with_buyer → ready_for_import
                                                → importing → stocking → completed
```

Table: status | UI badge color | who can act | possible next states | what triggers the transition.

---

### 5.4 Softgoods Flow

Mirror the hardgoods section but flag every divergence — Breakdown.md **skipped softgoods entirely**, and this is one of the biggest gaps.

Key differences to cover explicitly:

| Aspect | Hardgoods | Softgoods |
|---|---|---|
| Status field | Single `Order.status` | Split: `employee_status` + `vendor_status` |
| QA role | Specialist between vendor and buyer | Employee QA only (no buyer collection step) |
| Product structure | Flat product list | Attribute grid (size × color variants) |
| Import target | Dynamics F&O | Pimberly (async, streamed via SSE) |
| Stocking table | Yes | No |

Pages: portal overview, start a new order, order details, vendor collection (attribute grid), employee QA, import to Pimberly (call out the SSE progress stream), completion, status reference.

Screenshots: none exist yet — all TODO. Suggested naming: `sg-01-portal.png` … `sg-08-complete.png`.

---

### 5.5 Management Tools

#### 5.5.1 MAP Holiday Manager (`40-management/01-map-holiday-manager.md`)
- Model: `vendor.VendorMapHoliday`.
- What a MAP holiday represents (a window in which vendor's MAP pricing is relaxed for a promo).
- How to create: pick vendor, brand filter, date range, description.
- How vendors see it on their portal.
- Screenshot: `holiday-manager.png` (new).

#### 5.5.2 Helpful Links (`40-management/02-helpful-links.md`)
- Model: `purchasing.HelpfulLink`.
- Create link with URL + optional file upload (`upload_to='helpful_links/'`).
- Ordering / visibility (all vendors see all links).
- Vendor-side rendering location on the vendor portal.
- Screenshot: `helpful-links-admin.png`, `helpful-links-vendor-view.png`.

#### 5.5.3 Notifications Inbox (`40-management/03-notifications-inbox.md`)
- The dashboard Notifications tab aggregates three models:
  - `vendor.VendorNotification` — onboarding/approval requests
  - `hardgoods.OrderNotification` — PPL lifecycle events
  - `softgoods.OrderNotification` — softgoods lifecycle events
  - `purchasing.OrderNotification` — vendor QA workflow
- Status meanings: `new`, `updated`, `completed`, `alert`, plus purchasing-specific: `vendor_submitted`, `vendor_qa_ready`, `vendor_approved`, `vendor_updates_complete`.
- How to acknowledge / dismiss.
- Which actions in the app fire which notifications (short "when you see X, it means Y" table).
- Screenshot: `notifications-inbox.png`.

---

### 5.6 Admin (New — not in Breakdown.md)

#### 5.6.1 User Management (`50-admin/01-user-management.md`)
- Where employees and vendor users are administered.
- How to change a user's group.
- Password reset / invite resend for vendor users.
- ADFS users cannot have local passwords — call out.

#### 5.6.2 Error Log (`50-admin/02-error-log.md`)
- The `errorlog` app captures exceptions via `errorlog.middleware.ErrorCaptureMiddleware`.
- Where admins view logged errors, how they're scrubbed (`errorlog/scrub.py`), and how notification emails fire.
- Retention policy (if any).

#### 5.6.3 Background Jobs & Scheduler (`50-admin/03-background-jobs-and-scheduler.md`)
- The `tasks:check_item_creation` endpoint (bearer-token auth via `SCHEDULER_SECRET`).
- Azure Scheduler calls it on a cron; it calls `check_product_creation()` under a `JobLock` mutex.
- What to do if the lock is stuck (10-minute stale timeout).
- How to manually re-trigger from Azure portal.

#### 5.6.4 Dynamics Mode & Config (`50-admin/04-dynamics-mode-and-config.md`)
- `settings.DYNGRAPH_MODE` values and what each means (real / mock / disabled).
- Where configured: `core/utils/dynamics_config.py`, environment variables.
- How to safely toggle for staging vs prod.
- Warning: switching to real in a lower environment can create live vendor records in F&O.

---

## 6. Screenshot Capture Checklist

Existing screenshots referenced in [Breakdown.md](Breakdown.md) — **none exist in the repo today**; all must still be captured. Track them here as work items.

### From Breakdown.md (keep filenames, move under `docs/img/`)
- [ ] `dashboard.png`
- [ ] `vendor_details.png`
- [ ] `vendor_functionality.png`
- [ ] `company_profile.png`
- [ ] `vendor_contacts.png`
- [ ] `vendor_addresses.png`
- [ ] `order_details.png`
- [ ] `payment_terms.png`
- [ ] `rebates.png`
- [ ] `defective-newstores.png`
- [ ] `specialorders.png`
- [ ] `marketing.png` (or split into `marketing-coop.png`, `marketing-map.png`, `marketing-discounts.png`)
- [ ] `documents.png`
- [ ] `hg-1.png` … `hg-11.png` (rename to `hg-01-portal.png` … `hg-11-stocking-mass-edit.png` for readability)
- [ ] `hg-images.png`

### New (not in Breakdown.md — added by this plan)
- [ ] `login-page.png`, `login-employee-link-highlight.png`
- [ ] `vendor-list.png`
- [ ] Onboarding series: `onboarding-stub-create.png`, `onboarding-invite-email.png`, `onboarding-step-1.png` through `onboarding-step-4.png`, `onboarding-approval.png`
- [ ] Softgoods series: `sg-01-portal.png` through `sg-08-complete.png` (~10 shots)
- [ ] `holiday-manager.png`
- [ ] `helpful-links-admin.png`, `helpful-links-vendor-view.png`
- [ ] `notifications-inbox.png`

---

## 7. Writing Style Rules

- **Second person, imperative mood.** "Click **Save**." not "The user clicks save."
- **Bold every UI label.** Field names, buttons, tab names.
- **Explain the why, briefly.** One sentence per screen explaining the business purpose so a new hire knows *why* they're clicking, not just *what* to click.
- **Never assume screen state.** Every walkthrough starts from the dashboard or a named prerequisite state.
- **No screenshots without alt text.** No exceptions.
- **Prefer tables over prose for field references.** Readers scan, they don't read.
- **Document the current behavior, not the ideal behavior.** If a page has a known rough edge, note it under "Common issues" rather than pretending it works cleanly. Refactors-in-flight (e.g., stocking-table redesign in [plan.md](plan.md)) get a `> **Note:**` callout at the top.

---

## 8. Vendor-Facing Documentation (v2)

Out of scope for v1 but needs a placeholder plan so we don't repeat this exercise later. Mirror the employee doc structure but from the vendor side:

- Vendor login (local account, password reset)
- Vendor portal dashboard tour
- Editing company info / contacts / addresses (which fields they can change vs read-only)
- Responding to a hardgoods PPL — the vendor collection form
- Responding to a softgoods order — attribute grid
- Uploading documents
- Onboarding wizard (their side of §5.2.15)
- Reading notifications from Murdoch's

Each of the above will need its own set of screenshots captured from a vendor account. Blocked on v1 finishing.

---

## 9. Open Questions To Resolve Before Writing

Ask the product owner / user of this repo before drafting each section:

1. **Reopening completed PPLs** — is it admin-only, or blocked entirely? (§5.3.9)
2. **Deactivating a vendor** — what actually happens to their open PPLs, users, and Dynamics link? (§5.2.14)
3. **Documents tab** — is there a required-vs-optional document list, and does expiration trigger a notification? (§5.2.13)
4. **Softgoods Pimberly import** — is retry automatic on failure, or manual? (§5.4)
5. **Notification acknowledgment** — is there a "mark read" action, or do they auto-clear on status change? (§5.5.3)
6. **Stocking table redesign** — has it shipped? If yes, document the new layout; if no, keep the "future note" callout. (§5.3.8)
7. **Season code migration** — same as above. (§5.3.6 / §5.3.8)
8. **Helpful Links** — any per-vendor or per-group visibility, or is it truly global? (§5.5.2)

---

## 10. Gap Summary — What Breakdown.md Missed

For quick reference when defending the size of this plan:

| Missing area | Where covered in this plan |
|---|---|
| Softgoods flow entirely | §5.4 |
| Vendor onboarding wizard | §5.2.15 |
| Employee vs vendor role split | §1, §5.1.3 |
| Vendor-side view of collection forms | §5.3.4, §8 |
| Status/state reference tables | §5.3.10, §5.4 (softgoods) |
| Notification model breakdown | §5.5.3 |
| Admin surfaces (users, error log, jobs, Dynamics config) | §5.6 |
| Field-level reference tables per tab | §5.2 outline |
| Screenshot capture checklist | §6 |
| Terminology glossary | §2.2 |

---

## 11. Suggested Execution Order

1. Confirm answers to §9 open questions with the product owner.
2. Create the `docs/` skeleton (empty files with just the H1 + template from §2.1).
3. Capture all screenshots in one sitting per role (Employee sweep, then Vendor sweep) — cheaper than writing prose and pausing to screenshot.
4. Write §5.1 (Getting Started) first — it's short and validates the conventions.
5. Write §5.3 (Hardgoods) next — highest business value, biggest gap over the current one-liner in [Breakdown.md](Breakdown.md).
6. Write §5.4 (Softgoods) — while the pattern is fresh from hardgoods.
7. Write §5.2 (Vendor Management tabs) — heavy field-reference tables; batch them.
8. Write §5.5 and §5.6.
9. Vendor-facing docs (§8) as a separate deliverable.
10. Publish somewhere readable (internal wiki, GitHub Pages from `docs/`, or leave as in-repo markdown).
