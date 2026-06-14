# Implementation Plan: Confidential Manager Gateway & Access Separation

We will refine the AuraStay architecture to clearly segregate public-facing guest pages from confidential backoffice management consoles. 

---

## User Review Required

> [!IMPORTANT]
> **Confidential Authorization Guard**: Rather than using complex routing middleware, we will implement a client-side **Security Guard** in the nested [dashboard layout](file:///c:/Users/SHUBHAM/OneDrive/Documents/Hotel%2520management/frontend/src/app/dashboard/layout.tsx). 
> - All `/dashboard` routes (analytics, calendar, rooms, bookings, invoices) will check the Zustand store for an `isAuthorized` flag.
> - If `isAuthorized` is `false`, the layout will render a premium **Manager Access Gateway** terminal overlay, blocking all dashboard content.
> - Entering the demo credentials (Access Code: `AURA-GM-2026`) will unlock the dashboard with a smooth fade transition.
> - Clicking "Lock Console" in the sidebar will immediately revoke access, inverting the flag to `false`.

> [!TIP]
> **Confidential Brand Stylings**: The Gateway and Dashboard will feature strict business indicators:
> - `Restricted Access — Authorized Personnel Only` warnings.
> - Confidentiality banners (`Internal Operations Terminal & Registry`).
> - Sleek security locks and scanning animation micro-effects.

---

## Proposed Changes

We will edit the store, sidebar layout, and dashboard layout files.

### [Component: Store & Authorization Flag]

#### [MODIFY] [useHotelStore.ts](file:///c:/Users/SHUBHAM/OneDrive/Documents/Hotel%2520management/frontend/src/store/useHotelStore.ts)
- Add `isAuthorized` (boolean) to the state.
- Add `setAuthorized(authorized: boolean)` action to toggle the state.

---

### [Component: Manager Access Gateway & Dashboard Layout]

#### [MODIFY] [layout.tsx](file:///c:/Users/SHUBHAM/OneDrive/Documents/Hotel%2520management/frontend/src/app/dashboard/layout.tsx)
- Check the `isAuthorized` flag from `useHotelStore`.
- If unauthorized, render the **Manager Access Gateway** screen:
  - Visual lock badge, warning notices, access code input.
  - Verification loading state (spinners, validation checks).
- If authorized, render the backoffice console (Dashboard sidebar, top bar, and nested pages).

#### [MODIFY] [DashboardSidebar.tsx](file:///c:/Users/SHUBHAM/OneDrive/Documents/Hotel%2520management/frontend/src/components/DashboardSidebar.tsx)
- Add the warning label: `RESTRICTED OPERATIONS CONSOLE`.
- Change the "Exit Console" button logic:
  - If clicked, call `setAuthorized(false)` to lock the session, then route the user to `/` (Home page) or `/dashboard` (Gateway).

---

## Verification Plan

### Automated Verification
- Run production compiler build:
  ```bash
  npm run build
  ```
  Ensure zero syntax, linting, or route generation warnings.

### Manual Verification
- Attempt to navigate to `/dashboard` directly and confirm the Access Gateway blocks the view.
- Type incorrect codes to verify validation warnings.
- Type `AURA-GM-2026` and verify the transition.
- Verify that other sub-routes (e.g. `/dashboard/calendar`) are also guarded.
- Click "Exit Console" / "Lock Session" in the sidebar and verify it relocks the dashboard.
