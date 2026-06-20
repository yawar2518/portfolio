# Yawar Abbas — Satellite Portfolio

A satellite-first personal portfolio built with **Next.js 14**, **Mapbox GL JS**, **Framer Motion**, and **Tailwind CSS**. The hero opens on a Mapbox globe, flies down to Pakistan over 3.5 seconds, and the camera flies between Choti Zareen, Lahore, and back as you scroll.

The signature element is the **live coordinates HUD** in the top-right corner — a small satellite-language touch that no other student portfolio has.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Mapbox token

```bash
cp .env.example .env.local
```

Then edit `.env.local` and paste your Mapbox public token (you already have one from asmaan.com — reuse it). Get a new free one at https://account.mapbox.com/ if needed.

### 3. Run locally

```bash
npm run dev
```

Open http://localhost:3000

### 4. Add your headshot (optional)

Drop a 3:4 portrait photo at `public/headshot.jpg` and uncomment the `Image` component in `components/About.tsx`.

### 5. Add your CV (recommended)

Drop your CV PDF at `public/Yawar_Abbas_CV.pdf` — the Contact section's Download CV link points there.

---

## 🌐 Deploy to Vercel

1. Push this folder to a new GitHub repo (e.g. `yawar2518/portfolio`)
2. Go to https://vercel.com/new and import the repo
3. Add the environment variable: `NEXT_PUBLIC_MAPBOX_TOKEN`
4. Deploy — done. Your URL will be `yawar-portfolio.vercel.app`

To connect a custom domain later, add it under Project → Settings → Domains.

---

## 🎨 Design Tokens

Defined in `tailwind.config.ts`:

| Token | Value | Use |
|-------|-------|-----|
| `bg` | `#050811` | Page background (deep space navy) |
| `amber` | `#FFB547` | Primary accent (sodium city-light) |
| `fiber` | `#00D4FF` | Secondary accent (fiber cyan), use sparingly |
| `ink` | `#F4F4F0` | Primary text (warm off-white) |
| `ink-muted` | `#94A3B8` | Body text |

Fonts: **Instrument Serif** (display), **Inter Tight** (body), **JetBrains Mono** (coordinates and labels).

---

## ✏️ How to Customize

- **Section content:** Edit the components in `/components/*.tsx`. Each section is self-contained.
- **Map locations:** `lib/locations.ts` — change coordinates, zoom, pitch.
- **Projects list:** `components/Projects.tsx` — edit the `PROJECTS` array.
- **Metrics on the ISP section:** `components/FieldWork.tsx` — edit the `METRICS` array.
- **Stack groupings:** `components/Stack.tsx` — edit the `STACK` array.
- **Contact links:** `components/Contact.tsx` — edit the `LINKS` array.

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Fonts and metadata
│   ├── page.tsx         # Main page — scroll-spy orchestration
│   └── globals.css      # Tailwind + custom Mapbox styles
├── components/
│   ├── SatelliteMap.tsx # The centerpiece — Mapbox + flyTo
│   ├── CoordinateDisplay.tsx  # Live coordinates HUD (signature)
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── FieldWork.tsx
│   ├── Projects.tsx
│   ├── Stack.tsx
│   └── Contact.tsx
├── lib/
│   ├── locations.ts     # Coordinates for each section pin
│   └── cn.ts            # Class-name merge utility
├── public/              # Your photos and CV go here
└── tailwind.config.ts   # Design tokens
```

---

Built in Lahore, 2026.
