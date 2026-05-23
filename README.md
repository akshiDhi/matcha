# 🍵 matcha girlie — tin log

A cute personal matcha tin tracker. Add tins, rate them 1–5 stars, log grade & tasting notes, sort your collection, and revisit your faves. Data saved to `localStorage` so your collection persists between visits.

## live demo

Host for free on **GitHub Pages** (instructions below) or drop the folder on any static host (Netlify, Vercel, Cloudflare Pages).

## features

- ✿ Add matcha tins with name, grade (Ceremonial / Latte / Culinary), tasting notes & star rating
- ✿ Sort by recent, top rated, or A–Z
- ✿ Stats bar — total tins, average rating, current fave
- ✿ Fully persistent via `localStorage`
- ✿ Responsive — works on mobile & desktop
- ✿ Zero dependencies, pure HTML + CSS + JS

## deploy to GitHub Pages

1. Create a new GitHub repo (public or private)
2. Push all three files:
   ```
   index.html
   style.css
   app.js
   ```
3. Go to **Settings → Pages → Branch: main → / (root) → Save**
4. Your site will be live at `https://<username>.github.io/<repo-name>/`

## file structure

```
matcha-girlie/
├── index.html   ← markup & structure
├── style.css    ← all styles & animations
├── app.js       ← state, localStorage, rendering
└── README.md
```

## customisation tips

- **Colours** — edit the CSS variables at the top of `style.css` (`:root { … }`)
- **Grades** — add/remove `<option>` tags in `index.html` and matching `.grade-*` styles in `style.css`
- **Font** — swap the Google Fonts `<link>` in `index.html` and update `font-family` references in `style.css`

---

made with matcha & love ♡
