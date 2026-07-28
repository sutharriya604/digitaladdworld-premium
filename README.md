# DigitalAddWorld — React Rebuild

The original DigitalAddWorld website (static HTML/CSS/JS + Express/Firebase
backend), rebuilt on React + Tailwind + Framer Motion — **same logo, same
colors, same content, same functionality** as the original site, just with
clean, componentized, maintainable code.

```
digitaladdworld-premium/
├── frontend/   React 18 + Vite + Tailwind CSS + Framer Motion + Lucide icons
└── backend/    Node.js + Express + Firebase (Admin SDK), same API contract
```

## Quick start

### 1. Backend

```bash
cd backend
cp .env.example .env      # fill in JWT_SECRET, Firebase creds, etc.
npm install
npm run dev                # http://localhost:5000
```

The Admin SDK needs Google Application Default Credentials — either run
`gcloud auth application-default login`, or set `GOOGLE_APPLICATION_CREDENTIALS`
to a service-account JSON key in `.env`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env      # points VITE_API_BASE_URL at your backend
npm install
npm run dev                # http://localhost:5173
```

## What this is

**Same visual identity as the original site**
- Original logo (`Companylogo.png`), same gradient header
  (`#29145c → #20c520`), same blue CTAs (`#007BFF`), same purple footer
  (`#35309c`) with green office cards, light page background.
- Same hero: image slider (5 original images) with the original
  "Your Powerhouse of Digital Marketing Solutions" tagline.
- Same stats (Happy Customers, Successful Businesses, Total Clients, Stars
  Reviews with the original numbers), same team section with the same
  employees/roles, same footer offices, socials and copyright text.
- Same pages: Home, About, Services, Projects, Career, Login, Register —
  same copy, same tech lists, same job listings, same project descriptions.

**What actually changed**
- Static HTML/CSS/JS → componentized React (Vite), so the same markup that
  used to live in giant inline `<style>` blocks is now reusable components
  (`Navbar`, `Footer`, `TeamCard`, `ServiceCard`, `ProjectCard`, `FAQItem`,
  contact form, etc.) with smoother, consistent Framer Motion animations
  instead of ad-hoc jQuery-style `<script>` tags.
- Deep-dived interactions (hero slider, services tabs, accordions, contact
  form validation) now use React state instead of manual DOM manipulation,
  but behave the same way.

**Backend — same API contract, cleaner architecture**
- `server.js` now only wires middleware and routes; logic lives in
  `routes/*.routes.js`, Firebase setup lives in `config/firebase.js`.
- Removed `db.js` — dead code connecting to a MongoDB instance the app
  never actually used (everything runs on Firebase).
- Fixed an inconsistency where `register` hashed passwords with `bcryptjs`
  while `login` compared with a different `bcrypt` build — both routes now
  use `bcryptjs` consistently.
- Added request validation (`express-validator`) on `/api/contact` and
  `/api/auth/*` instead of trusting raw `req.body`.
- `/api/users` no longer leaks the hashed password field in its response.
- Centralized error handling instead of a repeated try/catch per route.
- All API paths, request/response shapes, and business logic are unchanged,
  so this frontend (or the old static one) can talk to it without
  modification.

## Notes

- Firebase web config in `frontend/src/lib/firebase.js` reuses the
  project's existing Firebase project. Web API keys are not secret by
  design — access is governed by Firestore/Auth security rules, not by
  hiding the key.
- A couple of team photos and one project logo referenced in the original
  site weren't present in the uploaded assets — placeholders were
  substituted where needed; swap in `frontend/public/images/` at your
  convenience.
