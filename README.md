# Hannah Zhang — Digital Business Card

A minimalist personal brand website built with **React** and **Tailwind CSS**.

## Quick start

```bash
cd ~/Desktop/hannah-zhang-digital-card
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Customise content

Edit **`src/data/content.ts`** to update:

- Hero text and images
- About copy
- Business cards (links, services, courses)
- Interview videos (embed URLs, thumbnails, external links)
- Contact details and social links

## Replace images

Add your photos to **`public/images/`** using the filenames referenced in `content.ts`, for example:

- `hero-placeholder.jpg`
- `about-placeholder.jpg`
- `bws-placeholder.jpg`
- `everlink-placeholder.jpg`
- `bmi-placeholder.jpg`
- `interview-placeholder-1.jpg`

Until real images exist, styled placeholders are shown automatically.

## Project structure

```
src/
  data/content.ts      ← all copy & links
  components/          ← UI sections
  App.tsx
  index.css            ← global styles & button classes
```

## Colour palette

| Name        | Hex       |
|-------------|-----------|
| Cream       | `#FAF8F5` |
| Champagne   | `#C9A962` |
| Ink (black) | `#1A1A1A` |
| Stone       | `#6B6B6B` |
| Mist        | `#E8E6E3` |
