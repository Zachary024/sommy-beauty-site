# Sommy Braids & Beauty — Management Guide

A professional, animated, fast-loading landing page built with plain **HTML, CSS and JavaScript**.
No frameworks, no build tools and no backend server are required.

Design: rich purple hero with the original purple / pink / gold flyer palette, a light ivory body,
animated flyer cards, floating badges, counting stats, a scrolling services marquee and smooth
fade-in animations as you scroll.

---

## 1. Files in this folder

| File / folder | What it does |
| --- | --- |
| `index.html` | All page content, sections, links and image placements |
| `css/style.css` | Colours, fonts, layout, animations and all responsive breakpoints |
| `js/script.js` | 9 small commented interactive features (see Section 4) |
| `images/flyer-gold.jpg` + `flyer-gold.webp` | Your black & gold flyer — Hero front card (click to enlarge) |
| `images/flyer-purple.jpg` + `flyer-purple.webp` | Your purple & pink flyer — Hero back card and About section |
| `images/look-*.jpg` + `look-*.webp` (×4) | Individual hairstyle photos in Signature Looks |
| `screenshots/` | Desktop, tablet and mobile previews of the finished page |
| `MANAGEMENT_GUIDE.md` | This guide |

> **Why two versions of each image (`.jpg` and `.webp`)?**
> Modern browsers load the smaller `.webp` version automatically, which makes the page load
> much faster. Older browsers fall back to the `.jpg`. Both files must be uploaded together.

## 2. How to view the page

- **Quickest:** Double-click `index.html` to open it in your browser.
- **Local server (optional):** In this folder run `python3 -m http.server 8000`, then visit `http://localhost:8000`.
- **Live website:** Upload the whole folder to any web host (see Section 7).

## 3. Page sections (top to bottom)

1. **Header** — logo, navigation links, "Book Now" button, mobile hamburger menu.
2. **Hero** — headline, short intro, booking/call buttons, animated stat counters
   (styles done, years of craft, client rating), layered flyer cards with floating badges.
3. **Services marquee** — an infinitely scrolling ribbon of service names.
4. **Our Services** — six service cards with filter buttons (All / Braids & Cornrows /
   Hair Attachments / Beauty). Each card's "Book This Service" button fills the booking
   form below and scrolls to it.
5. **Signature Looks** — four distinct hairstyle photos. Click any photo to view it larger.
6. **About** — your purple flyer with salon details.
7. **Reserve Your Chair** — contact panel plus the WhatsApp booking form.
8. **Find Us + FAQ** — address, phone lines, opening hours and common questions.
9. **Footer** — quick links, contact details and copyright year (updates automatically).

## 4. The 9 JavaScript features (`js/script.js`)

1. Mobile hamburger menu
2. Header shadow on scroll
3. Scroll-reveal fade-in animations (`IntersectionObserver`, no library needed)
4. Hero counters that count up when scrolled into view
5. Service filter buttons
6. "Book This Service" buttons that pre-fill the booking form
7. Image lightbox (click a flyer/photo to enlarge; close with ✕, background click or `Esc`)
8. Booking form → opens WhatsApp with a ready-made message
9. Footer year (automatic)

To turn animations off for a visitor, the CSS already respects the
`prefers-reduced-motion` setting in their phone/browser automatically.

## 5. Easy edits you can make yourself

### Change the WhatsApp booking number
Open `js/script.js` and edit the SETTINGS block at the top:
```js
whatsappNumber: "2347011904169", // country code 234 + number, no + or spaces
```

### Change page text (prices, opening hours, address…)
Open `index.html` and edit the wording directly. Search for the text you want to change.
Service cards, FAQ answers, phone numbers and opening hours are all plain text there.

### Change the hero counters (500+, 8+, 4.9/5)
In `index.html`, find the three numbers with `data-count="500"`, `data-count="8"` and
`data-count="4.9"` and change the values.

### Change colours
Open `css/style.css` and edit the colour values in the `:root` block at the very top
(purple, pink, gold, ivory). Everything updates across the page automatically.

## 6. Replacing images

1. Save your new photo with the **same filename** (e.g. `look-feed-in-cornrows.jpg`).
2. Also create a `.webp` version with the same name (`look-feed-in-cornrows.webp`).
   Free converters can do this; a 1000px-wide image is a good size and keeps loading fast.
3. Upload both files into the `images/` folder, replacing the old ones.
4. No changes to `index.html` are needed.

## 7. Publishing the page (making it a real website)

1. Upload the **entire `sommy-beauty` folder** (all files and subfolders) to any web host —
   for example Netlify, Vercel, GitHub Pages, or your domain host's file manager.
2. Make sure `index.html` ends up at the top level of the site.
3. Visit your domain — the page should load within a second or two on mobile data
   thanks to the optimised `.webp` images and lazy loading.

## 8. Responsive design (tested)

The page was tested at widths from 320px (small phones) to 1920px (large screens)
with zero horizontal scrolling or overlapping elements:

| Breakpoint | Layout |
| --- | --- |
| ≤ 1024px | Hero stacks vertically; flyer below the text |
| ≤ 768px | Hamburger menu; single-column sections |
| ≤ 520px | Compact type, full-width buttons, 2-column looks grid |
| ≤ 380px | Extra-small phones |

## 9. Troubleshooting

| Problem | Fix |
| --- | --- |
| Booking opens the wrong WhatsApp number | Edit `whatsappNumber` in `js/script.js` (Section 5) |
| An image is missing | Check the file exists in `images/` with the exact same name, and that BOTH `.jpg` and `.webp` were uploaded |
| Page looks broken after editing | Upload the files again; make sure the folder structure (`css/`, `js/`, `images/`) is preserved |
| Animations don't play | They only run once per scroll into view; also check the visitor hasn't enabled "reduce motion" on their device |
| Counter shows 0 | It counts up when scrolled into view — scroll down to the hero stats |

---

*Built for Sommy Braids & Beauty — Ifite, Awka. Look Good • Feel Good • Be Beautiful.*
