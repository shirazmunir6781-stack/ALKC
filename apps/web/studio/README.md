# Sanity CMS Setup — ALKC Website

English-only content management for services, projects, gallery images, and testimonials.

## 1. Create a Sanity project

1. Go to https://www.sanity.io/manage and sign in (Google or email).
2. Create a project named **alkc-website**.
3. Use dataset **production**.
4. Copy the **Project ID**.

## 2. Environment variables

Add to `apps/web/.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_read_token
```

Create a read token under Project → API → Tokens.

Add the same three variables in **Vercel → Project Settings → Environment Variables** for Production, Preview, and Development.

## 3. CORS origins

In Sanity Manage → API → CORS origins, add:

- `http://localhost:3000`
- `https://alkc.ae` (and any preview domains)

Enable credentials if prompted.

## 4. Admin panel (password protected)

Set `CMS_PASSWORD` in `.env.local` (and Vercel). Then open:

- Local CMS: http://localhost:3000/cms
- Local Studio: http://localhost:3000/studio
- Live: https://alkc.ae/cms

Unauthenticated visitors are redirected to `/cms/login`.

## 5. Seed initial content

After env vars are set:

```bash
cd apps/web
npx sanity@latest dataset import studio/seed/initial-content.ndjson production --replace
```

Then open `/studio` and upload photos for each service and featured project.

Seed includes:

- 8 services (Wooden Doors → Meeting Tables)
- 9 featured projects (Embassy + palace + commercial + Villa Qais)
- 5 testimonials

Gallery images should be uploaded in Studio (category + alt text required).

## 6. Fallback behaviour

If Sanity env vars are missing, the site keeps using the existing local content files so public pages never break.
