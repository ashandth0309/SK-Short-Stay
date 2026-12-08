# SK Short Stays — editorial single-page release

Official website source for a furnished holiday home in Wellawatte, Colombo 06. Static Next.js export, no on-site payments, no booking database, two independent enquiry channels. The direct rate is an estimate; Booking.com controls its own rates and conditions.

## Local development

Install the existing dependencies and local Fontsource packages (if missing):

```cmd
npm install @fontsource-variable/manrope @fontsource-variable/cormorant-garamond
npm run dev
```

## Preview QA (not indexable)

```cmd
set SITE_URL=https://skshortstays.lk
set SEO_INDEXING=false
npx tsc --noEmit
npx eslint src public/sk-interactions.js scripts tests playwright.config.ts next.config.ts
npm run build
npx playwright install chromium firefox webkit
npx playwright test
```

Run `node scripts/serve-static.mjs` separately for manual viewing of the real static build at http://127.0.0.1:3100. Stop it before Playwright starts its own server. Do not use `next start` with static export. The local server does not emulate Cloudflare headers or redirects; verify those in a hosted preview.

## Release

1. Review docs/property-facts.md with the owner; confirm all published facts, photos, phone numbers and direct-stay policies.
2. Review mobile and desktop screenshots with installed fonts and run Lighthouse. Confirm the clean Booking.com link manually. Never send test bookings or WhatsApp messages in automated QA.
3. Only after approval, rebuild with `set SITE_URL=https://skshortstays.lk` and `set SEO_INDEXING=true` (in CMD). Run `npm run build` and verify `out/index.html` has the canonical apex domain and index/follow directives, and `out/sitemap.xml` contains the homepage only. Run the QA suite against this exact artifact.
4. Upload **out/** only to a Cloudflare Workers Static Assets project or Pages Direct Upload project. Do not upload the source ZIP. Keep public preview hosts noindexed or protected; host-level rules should not block the official production hostname. Set up the official custom domain, HTTPS, and www-to-apex redirect. Preserve existing mail/DNS records.
5. Verify HTTP 200 for the apex, `_headers` on the live response, old route redirects (including fragments), real mobile browsers, external links and absence of production noindex. Submit sitemap and request homepage indexing using Google Search Console. No ranking guarantee.
6. Review Git diff and scan for any private test numbers or secrets before commit. Confirm `git remote -v` and `git fetch personal`. Push only approved changes to the personal fork using normal fast-forward update, not `origin` or force push.

Cloudflare documentation: https://developers.cloudflare.com/workers/static-assets/ ; https://developers.cloudflare.com/pages/get-started/direct-upload/ ; https://developers.cloudflare.com/pages/configuration/redirects/ ; https://developers.cloudflare.com/pages/configuration/headers/ . Next.js export: https://nextjs.org/docs/app/guides/static-exports .

## Implementation and limitations

`src/config/property.ts` is the new public content and photo registry. `src/app/page.tsx` is the main editorial page. `src/app/globals.css` is the only active design sheet. `public/sk-interactions.js` progressively enhances the server-rendered document; the direct form is disabled until the handler is ready and direct phone/WhatsApp fallback links remain available. Old source components may remain in the repository for rollback but are not used. Historical routes are moved outside the source tree by the installer, with Cloudflare redirects in `public/_redirects`.

The offline browser preview used for QA is not an actual Next.js export. See docs/design-review.md for the actual checks performed and outstanding local checks. Do not claim production readiness until all release gates pass.
