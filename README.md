# SaluNex

A responsive frontend prototype for the SaluNex healthcare platform, built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Included
- Public landing page (desktop and mobile)
- Separate patient and practitioner registration and sign-in screens
- Patient dashboard layout
- Practitioner dashboard layout
- Reusable `Logo`, `Button`, `SectionHeading`, `HeroPreview`, `SiteHeader`, `SiteFooter` and `PortalLayout` components
- File-based routing under `app/` using Next.js App Router
- Mock/demo content only

## Routes
| Path | Screen |
| --- | --- |
| `/` | Landing page |
| `/patient/login` | Patient sign in |
| `/patient/register` | Patient registration |
| `/practitioner/login` | Practitioner sign in |
| `/practitioner/register` | Practitioner registration |
| `/patient/dashboard` | Patient dashboard |
| `/practitioner/dashboard` | Practitioner dashboard |

## Project structure
```
app/
  layout.tsx            Root layout, fonts and metadata
  page.tsx              Landing page
  not-found.tsx         404 page
  globals.css           Tailwind CSS entry and design tokens
  patient/…             Patient login, register and dashboard routes
  practitioner/…        Practitioner login, register and dashboard routes
components/             Reusable TSX components
```

## Run locally
You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js (usually http://localhost:3000).

To create a production build and start it:

```bash
npm run build
npm run start
```

Type-check the project:

```bash
npm run typecheck
```

## Design system
- Type: Manrope for headings, Instrument Sans for body copy, Geist Mono for figures and micro-labels, loaded with `next/font`.
- Colour tokens, shadows and utilities live in `app/globals.css` under `@theme` (`page`, `surface`, `ink`, `accent`, `navy`, `positive`, `sand` and related ramps). Text tokens are tuned for WCAG AA contrast across light and navy surfaces.
- Shape language: pill actions, soft 20-30px double-bezel shells for feature surfaces, hairline editorial dividers for lists, and 10-14px radii for inputs and icon tiles.
- Motion: restrained hero and menu entrances, scroll-linked reveals where supported, and colour, border, shadow and transform transitions with a global reduced-motion fallback.
- Accessibility: skip links, visible focus rings, labelled landmarks and sections, keyboard-safe mobile navigation, native accessible information dialogs and honest prototype messaging.

## Important prototype limitations
- Authentication is simulated. The forms do not create accounts or store passwords.
- Dashboard names and content are sample data.
- Hospital discovery, symptom assessment, practitioner verification, appointments, messaging and payments are interface placeholders, not working healthcare services.
- Does not contain real patient or personal health information.
- The symptom-assessment experience must not be represented as a diagnosis. Clinical logic and health content require qualified clinical review.
- Before a real launch, implementation of secure backend authentication, role-based authorization, verified practitioner onboarding, privacy controls, audit logging, secure data storage, and appropriate legal/clinical governance will be done.

## Next development milestones
1. Extend the design system to the new directory and booking screens.
2. Add real page components for the hospital and practitioner directories.
3. Build the backend API and server-side session handling.
4. Add database models and secure authentication.
5. Add role-based route protection and practitioner verification workflow.
6. Add clinically reviewed symptom guidance only after governance is established.
