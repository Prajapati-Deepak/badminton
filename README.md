# Badminton academy website

A static marketing site: Next.js, React and Tailwind CSS. There is no server or database.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build

- **Your details:** `src/lib/site.ts`. Fill in a `null` when you know it. Until then the site goes by the mentor's name and leaves the training hours out.
- **Page copy:** `src/app/(public)/page.tsx` and the sections in `src/components/home` (levels are in `src/lib/levels.ts`, the rally in `src/lib/rally.ts`)
- **Photos:** `src/assets`
- **Colours, type and scroll motion:** `src/app/globals.css`. With reduced motion switched on, every section is laid out still.
- **Sign-in pages** (`/login`, `/signup`, `/admin/login`) are for show: nothing typed there is sent or stored.
- **The enquiry form** opens the visitor's own mail app with the message filled in.
- **Link preview and icons:** `opengraph-image.jpg`, `icon.svg` and `apple-icon.png` in `src/app`

## Deploy to Vercel

1. Push this repository to GitHub.
2. On vercel.com choose **Add New > Project** and import it.
3. Leave every setting as it is and press **Deploy**. No environment variables are needed.

Each later push to `main` goes live on its own. The site address in link previews and the sitemap comes from Vercel; after connecting a custom domain, redeploy once so it is picked up.
