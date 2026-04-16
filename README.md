# Intra World — Interior Decoration Website

A full-featured demo website for an interior decoration brand, inspired by IKEA India.

## Pages
1. **Landing** — Hero with product collage and brand story
2. **Login** — Sign in / Sign up with split-screen layout
3. **History** — Company timeline from 1990 to 2026
4. **Products** — Auto-sliding carousel + 10-item shop with cart, wishlist, filters
5. **Designs** — Room × Space design gallery (Kitchen/Bedroom/Hall/Dining × Home/Office/Shop)
6. **About** — Locations map, company info, star-rated feedback form

## Quick Setup

### Step 1: Extract to C: drive
Unzip this folder so you have `C:\IntraWorld\`

### Step 2: Install dependencies
Open Command Prompt or PowerShell:
```
cd C:\IntraWorld
npm install
```

### Step 3: Run
```
npm start
```

Your browser will open at **http://localhost:3000** with the full site.

## Build for Production
```
npm run build
```
Output goes to `C:\IntraWorld\build\` — ready to deploy.

## Tech Stack
- React 18
- Tailwind CSS 3
- Lucide React (icons)
- No external images — all visuals are CSS/SVG/emoji-based
