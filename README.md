# Ogo Ozegbe & Company Website

This is a Next.js 14 website starter. **Important: when uploading to GitHub, put `package.json`, `app/`, and the other project files directly in the repository root. Do not leave them inside an extra nested folder.**

## Deploy with GitHub + Vercel

1. Create/open the GitHub repository for this website.
2. Upload the *contents* of this folder (not the outer folder itself). At the top level of the GitHub repository you should see:
   - `package.json`
   - `app/`
   - `next.config.mjs`
   - `tsconfig.json`
3. Commit the files to the `main` branch.
4. In Vercel, import that GitHub repository (or open the existing project and connect the repository).
5. In **Settings → Build and Deployment** set:
   - Framework Preset: **Next.js**
   - Root Directory: **./** (repository root)
   - Build Command: leave the default (`npm run build`)
   - Output Directory: leave blank/default
   - Install Command: leave the default
6. Redeploy from the `main` branch.

## Run locally

Use Node.js 20 or newer:
```bash
npm install
npm run dev
```
Then open http://localhost:3000.

## Before going live

This is a front-end starter, not a production-connected property platform.
- Replace demo property photos and sample listings with company-approved material.
- Confirm all service claims, professional credentials, office addresses and contact numbers.
- The enquiry form and admin screen are demonstrations; connect a secure backend/email service and add authentication before accepting real client data.
- Configure the real domain and update the metadata URL before launch.
