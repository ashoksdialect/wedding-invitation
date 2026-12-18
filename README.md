# Shubha Vivaha — 3D Hindu Wedding Invitation

Mobile-first interactive 3D Hindu wedding invitation built with **Three.js**, **TypeScript**, and **Vite**.

## Features
- **Procedural 3D Temple Procession**: Begins at the carved Temple Entrance (*Maha Dwara*), travels down a gold-bordered Crimson Red Carpet flanked by seated wedding guests in traditional festive silk attire, and concludes at the illuminated *Garbhagriha* sanctum.
- **Handcrafted 3D Props**: Mango-leaf & marigold *Torana* garlands, hanging floral *ladi* strands with brass bells, 5-wick standing brass *Kuthuvilakku Deepams* with animated GLSL flames, *Poorna Kumbham Kalash*, *Varmala* rings, rotating *Panchang* mandala, and floating *Aarti* diyas.
- **Scroll-Driven Story**: Reveals welcoming family, bride & groom, date & *muhurat* timings, venue, special thanks, and a touch-friendly **Open in Google Maps** button.

## Customize Details
Edit `src/config/invitation.ts` to update names, timings, venue address, thank-you note, and your Google Maps URL.

## Local Development
```bash
npm install
npm run dev -- --host
```

## Deploy to Cloudflare
1. **Cloudflare Dashboard (GitHub Integration — Workers / Pages)**:
   - Connect the `ashoksdialect/wedding-invitation` repository.
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - (`wrangler.jsonc` is already configured for Cloudflare Workers Static Assets.)
2. **Or deploy directly with Wrangler CLI**:
   ```bash
   npm run build
   npx wrangler deploy
   ```
