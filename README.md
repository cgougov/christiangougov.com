# gougov.com

A personal homepage. The Seven Rila Lakes, drawn in pixels, used as navigation.

Капка по капка, вир става.

---

## Files

| File | What it is | Edit it? |
|---|---|---|
| `index.html` | Header text and the footnote | When your role changes |
| `writing.html` | The Writing page shell | Rarely |
| `reading.html` | The Reading page shell | Rarely |
| `marginalia.html` | The Marginalia page shell | Rarely |
| `about.html` | The About page and its fixed copy | Rarely |
| `data/site.js` | Lake links and state | When a section changes |
| `data/marginalia.js` | Quotes, newest first | **When adding a quote** |
| `data/reading.js` | Reading list and ratings | **When updating books** |
| `data/writings.js` | Writing shelf entries | **When adding writing** |
| `assets/style.css` | Palette, type, layout | Rarely |
| `assets/site-ui.js` | Shared theme toggle and season label | Rarely |
| `assets/rila.js` | Lake geometry, seasons, rendering | Rarely |
| `scripts/smoke_check.py` | Local and CI integrity checks | When site structure changes |

## Running it

Run the folder with Live Server in VS Code. There is no build step, npm, or
framework. The Writing page needs a local server to render PDF previews.

## Page order

Everything above the fold on a laptop: name, one identity line, the painting,
the proverb as its caption, and the seven-lake silhouette strip.
Последната капка and the footnote sit below.

That order is the argument. Who I am, what I am made of, where to find me.

## Posting an update

Add a quote to the top of the array in `data/marginalia.js`:

```js
{
  text: "...",
  source: "..."
}
```

The first entry appears automatically on the homepage as the latest drop.
Array order is the source of recency; quotes do not carry dates.

## Adding a piece to Writing

Writing pieces are PDFs hosted on your own domain, not links to Google Docs. A
Docs link reads as a draft. `christiangougov.com/writing/secondaries.pdf` reads as
published, and it survives you changing Google accounts.

1. Export the piece from Docs or Word as a PDF.
2. Save it into the `writing/` folder in this repo. Lowercase, hyphens, no spaces:
   `writing/gp-led-secondaries.pdf`
3. Add an entry to `WRITINGS` in `data/writings.js`:

```js
{
  title: "...",
  blurb: "One sentence on what it argues.",
  kind: "Papers",        // Papers or Notes
  date: "2026-06",
  file: "writing/gp-led-secondaries.pdf"
}
```

Page one renders as the thumbnail automatically. You never export an image.

If you want to link something you can't host, use `url:` instead of `file:` and
the card falls back to a plain tile with no preview.

**The previews need a server.** Double-clicking `writing.html` from Finder opens it
over `file://`, where the browser blocks the PDF read and you get plain tiles.
Use Live Server in VS Code, or check it on the deployed site. This is a browser
security rule, not a bug in the page.

## Turning on a lake

All seven lakes are live. External destinations open in a new tab; Contact
copies the email address.

| id | Name | Meaning | Altitude | Holds |
|---|---|---|---|---|
| `salzata` | Сълзата | The Tear | 2,535 m | building |
| `okoto` | Окото | The Eye | 2,440 m | writing |
| `babreka` | Бъбрекът | The Kidney | 2,282 m | reading |
| `bliznaka` | Близнака | The Twin | 2,243 m | marginalia |
| `trilistnika` | Трилистника | The Trefoil | 2,216 m | about |
| `ribnoto` | Рибното | The Fish | 2,184 m | meet |
| `dolnoto` | Долното | The Lower | 2,095 m | contact |

Altitudes are the commonly cited figures. Check them against a Bulgarian source
before you publish, since the English pages disagree by a few metres.

## Dark and light

Dark is the default. The toggle sits in the colophon and the choice is
remembered.

Dark is not an inverted interface. It is the same cirque at last light, so every
season has a dusk palette of its own. The base is a warm near-black, `#121410`,
never pure black, because pure black plus pixel art plus Cyrillic lands
somewhere neither of us wants to be.

## Seasons

The palette follows the actual month, no interaction required.

- December to March: the lakes freeze, everything goes to snow
- April to May: green with snow still lying high up
- June to August: full summer
- September to November: ochre and rust

The breathing lake glow, bird, and rare dark-sky shooting star are disabled
when the visitor requests reduced motion.

To preview another season, change `var SEASON = seasonNow();` in `assets/rila.js` to
`var SEASON = 'winter';` and change it back before deploying.

## Refining the lake shapes

The lakes are hand-authored polygons in `assets/rila.js`, written in a 140 x
100 design grid. They are close, but they are drawn from description rather
than traced.

To make them exact: open an aerial photograph of the cirque, overlay a 140 x 100
grid, read off the vertices, replace the `poly` arrays. Nothing else changes.
This is the single highest-value improvement left, because the names are
descriptions of the shapes.

## Deploying

The domain is `christiangougov.com`, registered at GoDaddy. You do not need to
move the registration to put the site live. You only need to move the DNS.

1. Push this folder to a GitHub repo named `christiangougov.com`.
2. Make a free Cloudflare account. Add a site, enter `christiangougov.com`,
   pick the Free plan. Cloudflare scans your existing records and then gives you
   two nameservers.
3. In GoDaddy: My Products, your domain, Nameservers, Change, choose "I'll use
   my own nameservers", paste the two Cloudflare ones. Propagation takes
   anywhere from a few minutes to a few hours.
4. In Cloudflare, Workers and Pages, create a Pages project, connect the GitHub
   repo. Framework preset "None", build command empty, output directory `/`.
5. In the Pages project, Custom domains, add both `christiangougov.com` and
   `www.christiangougov.com`. SSL is issued automatically.

Every push to `main` redeploys. About twenty minutes of setup, once.

While you're in GoDaddy: turn off the parked-page and upsell settings, and
confirm auto-renew is on.

**Cost.** Hosting, SSL, DNS, and analytics are all free. The only line item is
the GoDaddy renewal, which is usually meaningfully higher than the first-year
promotional price. If you'd rather pay wholesale, you can transfer the
registration to Cloudflare Registrar later, but ICANN blocks transfers for the
first 60 days after purchase, so put a reminder in your calendar rather than
trying it now. Moving the nameservers in step 3 is a separate thing and has no
waiting period.

## Before you publish

- [ ] Run `python3 scripts/smoke_check.py`
- [ ] Check every live lake destination
- [ ] Check the Writing PDFs and Reading essay links
- [ ] Check contact copy feedback and reduced-motion behavior
- [ ] Confirm Reading is ordered by rating
- [ ] Check the altitudes
- [ ] Look at it on a phone

## Notes on the design

Red appears once, on hover and focus. Don't add more.

The footnote sits at the bottom on purpose. Someone arriving sees a picture, a
proverb, and seven lake silhouettes. The Bulgarian names appear in the readout
when someone explores them. Someone who stays gets told what they are looking
at.

The name toggles between Christian Gougov and Христиан Гугов on click.
