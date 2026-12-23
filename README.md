# Badminton academy website

A static marketing site: Next.js, React and Tailwind CSS. There is no server or database.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build

- **Your details:** `src/lib/site.ts`. Fill in a `null` (academy name, training hours) and its dashed placeholder disappears.
- **Page copy:** `src/app/(public)/page.tsx`
- **Photos:** `src/assets`
- **Colours and type:** `src/app/globals.css`
- **Sign-in pages** (`/login`, `/signup`, `/admin/login`) are for show: nothing typed there is sent or stored.
- **The enquiry form** opens the visitor's own mail app with the message filled in.
