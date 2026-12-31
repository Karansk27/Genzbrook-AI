# Genzbrook AI website

Flowing Intelligence. AI Solutions & Automation.

Next.js (App Router), TypeScript, Tailwind CSS, Three.js / React Three Fiber, GSAP, Motion, Lenis and Supabase.

## Run it locally

Needs Node.js 20.19 or newer.

```bash
npm install
cp .env.example .env.local   # optional for a first look
npm run dev                  # http://localhost:3000
```

With no environment variables the public site runs from the files in `content/`.
Forms then tell the visitor they are not connected, and `/admin` shows a setup notice.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` then `npm start` | Production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm test` | Code tests |
| `npm run seed:sql` | Rebuild `supabase/seed.sql` from `content/` |

## Environment variables

See `.env.example`. Put real values in `.env.local` (local) or in Vercel (production). Never commit them.

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | https://genzbrook-ai.vercel.app |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Database content, admin sign-in |
| `SUPABASE_SECRET_KEY` | Saving form submissions. **Server only. Never prefix with `NEXT_PUBLIC_`.** |
| `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` | Email notifications |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `_CONTACT_PHONE`, `_WHATSAPP_NUMBER`, `_LINKEDIN_URL` | Contact details (also editable in the admin) |
| `NEXT_PUBLIC_SCHEDULING_URL` | Embedded booking calendar |
| `NEXT_PUBLIC_DEMO_*_URL` | Live demos. For Hugging Face use the direct `https://….hf.space` address |

`NEXT_PUBLIC_*` values are fixed at build time, so redeploy after changing one.

## Supabase setup

1. Create a project at supabase.com.
2. In the SQL Editor run `supabase/migrations/20261214000000_init.sql` (once).
3. Then run `supabase/seed.sql` to load the starting content.
4. In Authentication settings, **turn off new user sign-ups**.
5. In Authentication > Users, add your own user with a long unique password.
6. Make that user an admin in the SQL Editor:

   ```sql
   insert into public.profiles (id, email, role)
   select id, email, 'admin' from auth.users where email = 'you@example.com'
   on conflict (id) do update set role = 'admin';
   ```

7. Copy the project URL, publishable key and secret key into your environment variables.
8. Restart, then sign in at `/admin`.

There is no default admin account or password.

### How access is protected

- `proxy.ts` sends signed-out visitors to the login page.
- Every admin page and server action checks the `admin` role again.
- Row Level Security: the public can read published content only. Submissions have no public insert or read policy; only the server writes them, after validation, spam checks and rate limiting.
- Image uploads are limited to PNG, JPEG, WebP and AVIF, up to 3 MB.

## Deploy to Vercel

1. Push this folder to a private GitHub repository.
2. In Vercel choose **Add New > Project** and import it. The defaults work for Next.js.
3. Add the environment variables, with `NEXT_PUBLIC_SITE_URL=https://genzbrookai.com`.
4. Run the Supabase migration and seed **before** the first deploy that has Supabase variables.
5. Deploy.

### Connect genzbrookai.com

1. Vercel project > **Settings > Domains**: add `genzbrookai.com` and `www.genzbrookai.com`.
2. At your domain registrar, add the DNS records Vercel shows.
3. Wait for verification. Vercel issues the SSL certificate automatically.

Check the current terms of Vercel, Supabase and Resend before relying on a free plan for a company website.

## SEO after launch

- Add the site to Google Search Console and submit `https://genzbrookai.com/sitemap.xml`.
- Set page titles and descriptions under Admin > SEO metadata.

## Folder structure

```
app/(site)/        public pages
app/admin/         admin login and dashboard
app/actions/       server actions (forms, admin)
components/        UI by area: animations, three, hero, sections, forms, admin…
content/           starting content and fallback
lib/               supabase, content, validation, admin, seo
supabase/          migration and seed
tests/             code tests
proxy.ts           protects /admin
```

## Testing status

Checked while building:

- [x] TypeScript, ESLint (warnings only) and production build
- [x] Code tests: form validation, admin form parsing, solution finder, content references
- [x] Public pages rendered in a headless browser at desktop and mobile sizes

**Not tested.** Do these on your own Supabase project before launch:

- [ ] Migration and seed run without errors
- [ ] Admin sign-in; a non-admin user is refused
- [ ] Create, edit, publish, draft, archive and delete in each content section
- [ ] Image upload
- [ ] Each form saves a row, and it appears in the inbox
- [ ] Email notification arrives
- [ ] Signed out, the API cannot read submissions or drafts
- [ ] Live demo and scheduler embeds, once their URLs are set
- [ ] A real phone and a real desktop GPU for the 3D animation
- [ ] Lighthouse on the deployed site

## Before you publish

- Confirm each product's status and every project description in the admin.
- Add your real contact details.
- The Privacy, Terms and Cookie pages are drafts. Have them reviewed, then set `legalReviewed = true` in `content/legal.ts`.
- Deleting an entry does not delete its uploaded image from Storage.

## Launch checklist
1. Vercel: import the repo, add the variables from `.env.example`, deploy. Set the project name to `genzbrookai` (if taken, set NEXT_PUBLIC_SITE_URL to the URL you get).
2. Google Search Console: add a URL-prefix property, choose "HTML tag", put the token in GOOGLE_SITE_VERIFICATION, redeploy, verify, submit `/sitemap.xml`.
3. Bing Webmaster Tools: import from Search Console, or put the msvalidate.01 token in BING_SITE_VERIFICATION.
4. Custom domain: Vercel > Settings > Domains, add the domain, create the DNS records Vercel shows, wait for HTTPS, set NEXT_PUBLIC_SITE_URL to it, redeploy. The old vercel.app host then redirects (308, permanent). Add the new property in Search Console.
