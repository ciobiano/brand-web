# sirr.raph

The personal site of Israel Obiano (most people call me Raph), a design engineer in Abuja. I
design the screens and write the code. The site shows what I've built, who I am and how to reach
me.

Two products have their own case study pages:

- **Ordio** ([ordio.space](https://ordio.space)) turns a voice recording, a podcast episode or
  a clip's audio into a captioned video, timed word by word. The page uses Ordio's own colours.
- **Sharpener** ([sharpener-xi.vercel.app](https://sharpener-xi.vercel.app)) is a free design
  and whiteboard app for Mac, Windows and Linux. The page links to Sharpener's own site for
  downloads.

## Pages

| Route | What's on it |
|---|---|
| `/` | Hero with the `sirr.raph` wordmark over a canvas of image cards, selected work, journal |
| `/projects` | All published projects, filterable by tag |
| `/projects/ordio` | Ordio case study |
| `/projects/sharpener` | Sharpener case study |
| `/agency` | About me and what I do |
| `/journal` | Journal posts |
| `/contact` | Contact form (opens your mail app with the message filled in), email, location |

The journal posts are samples for now, and the page says so. Projects marked `sample: true` in
`src/data/index.ts` stay off the site until they're real.

## Stack

- Next.js 14 (App Router), React 18, TypeScript
- Tailwind CSS 3
- GSAP with ScrollTrigger and ScrollSmoother for scroll, text reveals and page intros
- `next-transition-router` for the page transitions
- Athletics for headings and body, self-hosted in `public/fonts/`, with Inter as the fallback
- Mapbox through `react-map-gl` for the map on the contact page (optional)

## Run it locally

You need Node 18.17 or newer.

```sh
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
npm run lint
```

The contact page shows a Mapbox map when `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` is set, for example in
`.env.local`. Without it, the page shows the location as text. Nothing else needs a key.

## Changing the content

Almost all the copy lives in `src/data/`, so most edits don't touch a component.

- `src/data/index.ts`: name, handle, email, location and tagline (`companyInfo`), social links,
  hero images, projects, journal posts, services, navigation and footer links. A social link
  with an empty `href` stays hidden.
- `src/data/ordio.ts`: the Ordio case study.
- `src/data/sharpener.ts`: the Sharpener case study. Its numbers come from the Sharpener repo
  and need updating after each Sharpener release.
- `src/data/types.ts`: the shapes all of the above follow.

Colours are in `tailwind.config.ts`. The site's own palette uses the `kainé-*` names, and each
product page has its own set (`ordio-*`, `sharpener-*`). Product pages take the product's colours
but keep the site's typography.

Images and video are in `public/assets/`, with a folder per product.

## Layout

```
src/app/                  routes, one folder per page, page-only parts in _components/
src/soul/sections/        shared sections: nav, hero, cases, journal, footer
src/soul/primitives/      buttons, badges, cursor, wordmark, page transitions
src/hooks/                GSAP animation hooks (text reveal, scroll entrance, page intro)
src/lib/                  motion settings, GSAP helpers, utils
src/data/                 site content
public/fonts/             Athletics
public/assets/            images and product media
```

## Credits

The layout started as a study of the [kainé](https://www.kainé.ch) agency site, which is where the
`kainé-*` colour names come from. The copy, products and brand are mine.
