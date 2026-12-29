# angeliquewages.com

Static portfolio for Angélique Wages, bilingual EN/FR creative copywriter in Paris. Built with Astro and deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev
npm run build
```

## Content

- Site metadata, bio, CV and brand list live in `src/data/site.ts`.
- Homepage sections and all 15 project case studies live in `src/data/projects.ts`.
- Archived Cargo 2 site lives under `/first-edition/` (`src/data/firstEdition.ts`, `noindex, nofollow`).
- Optimized WebP images and H.264 MP4 videos live in `public/media/`.

## Connecting the custom domain (IONOS, ex 1&1)

Important: `angeliquewages.com` is registered at IONOS, but its nameservers are currently delegated to `ns1.cargo.site` and `ns2.cargo.site`. DNS edits in IONOS have no effect until the nameservers move back to IONOS.

Follow this order:

1. In GitHub, open **Settings**, **Pages**, **Custom domain**, enter `angeliquewages.com`, and save.
2. Add `public/CNAME` containing `angeliquewages.com` and push to `main`. `astro.config.mjs` detects `public/CNAME` and switches `site` to `https://angeliquewages.com` and `base` to `/`.
3. In IONOS (**Domains & SSL**, `angeliquewages.com`, **DNS**), clean up the dormant IONOS parking records:
   - Remove `A 217.160.0.231`
   - Remove `AAAA 2001:8d8:100f:f000::200` (a leftover `AAAA` sends IPv6 visitors to parking and can block TLS)
   - Remove `www CNAME adsredir.ionos.info`
   - Keep existing `MX` and `SPF` records untouched.
4. In the IONOS DNS zone, add four `A` records for `@` pointing to GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   Add a `CNAME` record for `www` pointing to `fcatuhe.github.io`.
5. Switch the domain's nameservers in IONOS back from `ns1.cargo.site` / `ns2.cargo.site` to IONOS default nameservers.
6. If GitHub asks for domain verification, add the TXT record it provides. Once DNS propagates (allow up to 48 hours and keep Cargo active until then), enable **Enforce HTTPS** in GitHub Pages settings.

## Proposed copy and typo fixes (pending review)

### Clear typos

- [ ] `/sonic/`: `"Leaving your hungry to know more"` should be `"Leaving you hungry to know more"`
- [ ] `/nissan/`: `"To emphasize de Japanese origin"` should be `"To emphasize the Japanese origin"`
- [ ] `/bic/`: `"resonate accross Gen Z"` should be `"resonate across Gen Z"`
- [ ] `/info/` (CV): `"Mars-Sept 2015"` should be `"March-Sept 2015"` (or `"Mar-Sept 2015"`)
- [ ] `/info/` (bio): `"My job is to craft creative campaigns through storytelling and trends, instead I deliver impactful culture-proofed concepts..."` has a stray `"instead"` (e.g. `"My job isn't just to craft..."` or `"My job is to craft creative campaigns through storytelling and trends, delivering impactful, culture-proofed concepts..."`)

### Minor spelling, grammar and consistency

- [ ] `/girls-like-cars-too/`: `"toycar"` (twice) should be `"toy car"`
- [ ] `/zomnia/`: `"one of the most comfortable sleepwear"` should be `"some of the most comfortable sleepwear"` (or `"one of the most comfortable sleepwear ranges"`)
- [ ] `/zomnia/` (credits): `"Client: Mey bodywear"` should be `"Client: Mey Bodywear"`
- [ ] `/205/`: `"owners of iconic 205 cars and their passion for it"` should be `"owners of iconic 205s and their passion for them"` (or `"...for the car"`)
- [ ] `/lego/`: `"Lego Technic"` should be `"LEGO Technic"`
- [ ] Brand list & `/info/`: `"AirFrance"` should be `"Air France"`, and unify `"Media Monks"` vs `"Media.Monks"`
