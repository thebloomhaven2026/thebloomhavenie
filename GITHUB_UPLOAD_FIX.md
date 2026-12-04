# GitHub upload correction

The existing repository placed the application folder at `scr/`. Next.js expects the App Router under `src/app/` (or `app/`) at the repository root.

This corrected project already has the proper structure:

- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/components/`
- `public/logo/brand-logo.png`
- `package.json`, `tsconfig.json`, and Next.js configuration at the repository root

## Safest way to update the existing repository

1. Download and extract this ZIP on your computer.
2. Open your existing local clone of `thebloomhavenie` (the folder containing `.git`).
3. Copy **the contents** of the extracted project folder into that repository folder. Do not copy the outer folder itself.
4. Allow the operating system to replace matching files.
5. Remove the old `scr/` folder from the repository after confirming the `src/` folder is present.
6. In the repository folder, run:

   ```bash
   git status
   git add -A
   git commit -m "Fix Next.js source folder and add Phase 1 homepage"
   git push origin main
   ```

7. Confirm the GitHub repository root shows `src/`, `public/`, `package.json`, `tsconfig.json`, and `next.config.ts`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

The homepage is still a Phase 1 visual foundation. Product pricing, checkout, inventory, Stripe payments, customer accounts, and admin tools are not live yet.
