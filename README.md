# Zameer Hussain — Thumbnail Designer Portfolio

A premium single-page portfolio with a 3D animated hero (floating thumbnail cards), a trust-widget strip (happy clients, response time, delivery speed), a filterable portfolio gallery with lightbox, and an admin page for adding your real client work.

## Pages
- `index.html` — the public site (Home, Portfolio, Services, Hire Me)
- `admin.html` — password-protected page for you to add new portfolio projects (linked quietly at the bottom of the footer, not in the main nav)

## 1. Edit your details
Open `js/config.js` and update:

```js
name: "Zameer Hussain",
upworkUrl: "https://www.upwork.com/freelancers/~your-profile-id",  // your real Upwork profile link
whatsappNumber: "923001234567",   // your WhatsApp number, country code, no + or spaces
stats: [ ... ]                    // your real happy-client count, response time, delivery time
adminPassword: "zameer2026"       // change this to something only you know
```

## 2. Adding your real client work (the admin section)
1. Open `admin.html` in your browser and log in with your `adminPassword`.
2. Fill in the project title, category (Gaming, Vlog, Tech, Podcast, etc.), and upload the finished thumbnail image.
3. It's added instantly to your gallery — but **only on the browser/device you used**, since this is a static site with no server database.
4. When you're ready to make new work visible to *everyone* who visits your live site, click **"Download portfolio-data.js"** on the admin page, then replace the file at `data/portfolio-data.js` in your website folder with the downloaded one, and re-upload your site.

This keeps things simple with no backend required — the trade-off is that publishing new work is a quick "download → replace file → re-upload" step rather than instant for all visitors. If you'd like it to update live for everyone the moment you add it (no re-upload step), that needs a small real backend/database — happy to build that next if you want it.

> Note: the admin password is a basic deterrent, not real security — anyone who inspects the page source could find it. Don't use it to gate anything sensitive.

## 3. Placeholder content to replace
- **Portfolio gallery**: ships with 6 generated placeholder cards (colored cards with a play icon) so the gallery looks complete on day one. Replace them via `admin.html` with your real thumbnails.
- **Testimonials**: the 3 client quotes on the homepage are clearly marked as samples — swap in real reviews from your Upwork feedback once you have some to show.
- **Pricing packages**: adjust the 3 service cards (Starter / Creator Pack / Rush) to match your actual Upwork pricing.

## 4. Publishing the site
Static site, no build step:
- Upload the whole folder to any hosting (GitHub Pages, Netlify, Vercel, Hostinger, etc.)
- Or open `index.html` locally to preview

## Tech used
- Plain HTML/CSS/JS
- Three.js (via CDN) for the 3D floating thumbnail-card hero
- Google Fonts: Space Grotesk, Inter, IBM Plex Mono
