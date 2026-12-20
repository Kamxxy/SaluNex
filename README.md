# SaluNex — React starter

A responsive frontend prototype for the SaluNex healthcare platform.

## Included
- Responsive public landing page (desktop and mobile)
- Separate patient and practitioner registration/login screens
- Patient dashboard layout
- Practitioner dashboard layout
- Reusable Logo, Button, SectionHeading and PortalLayout components
- React Router navigation
- Mock/demo content only

## Run locally
You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Important prototype limitations
- Authentication is simulated. The forms do not create accounts or store passwords.
- Dashboard names and content are sample data.
- Hospital discovery, symptom assessment, practitioner verification, appointments, messaging and payments are interface placeholders, not working healthcare services.
- Do not enter real patient or personal health information.
- The symptom-assessment experience must not be represented as a diagnosis. Clinical logic and health content require qualified clinical review.
- Before a real launch, implement secure backend authentication, role-based authorization, verified practitioner onboarding, privacy controls, audit logging, secure data storage, and appropriate legal/clinical governance.

## Suggested next development milestones
1. Review and customise the visual design and logo.
2. Add real page components for the hospital and practitioner directories.
3. Learn and build the Node.js/Express API.
4. Add database models and secure authentication.
5. Add role-based route protection and practitioner verification workflow.
6. Add clinically reviewed symptom guidance only after governance is established.

## Project structure
```text
src/
  components/       Reusable UI components
  pages/            Route-level pages
  styles/            Global styles and responsive rules
  App.jsx            Route definitions
  main.jsx           React entry point
```
