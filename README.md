# Pagaret · web de presentació

Landing estàtica de Pagaret feta amb [Astro](https://astro.build), publicada a https://www.glamsw.com/pagaret/,
en català (`/pagaret/`), castellà (`/pagaret/es/`) i anglès (`/pagaret/en/`),
amb la política de privacitat i la pàgina de suport que demanen l'App Store i Google Play.
És un repositori independent. Reutilitza tres fitxers de l'app (textos de la política de privacitat i `src/config/legal.ts`),
que en té una còpia a `src/shared/app/` (vegeu «Textos compartits amb l'app»).

```bash
npm install
npm run dev      # http://localhost:4321/pagaret/
npm run build    # genera dist/pagaret/ (i copia _headers a dist/)
npm run check    # comprovació de tipus
npm run sync:app # torna a copiar els textos compartits des de ../pagaret
```

## Abans de publicar

Omple `src/config.ts`:

- `site` i `base`: el domini (`https://www.glamsw.com`) i el subdirectori (`/pagaret`). Canònics, hreflang i
  sitemap en depenen. Tots els enllaços interns passen per `withBase` (no escriguis camins `/…` a mà).
  No hi ha `robots.txt`: ha de ser a l'arrel de www.glamsw.com, que ha d'incloure
  `Sitemap: https://www.glamsw.com/pagaret/sitemap-index.xml`.
- El correu de contacte, el responsable i la data de la política es llegeixen de `src/shared/app/config/legal.ts`
  (còpia del `src/config/legal.ts` de l'app). Sense correu, la pàgina de suport diu «aviat hi haurà una adreça» i la política no té secció de contacte.
- `appStoreUrl` / `playStoreUrl`: mentre siguin `null` es mostren com a «Aviat».

## On és cada cosa

| Fitxer | Què hi ha |
|---|---|
| `src/i18n/ui.ts` | Tots els textos de la landing, en els tres idiomes |
| `src/i18n/privacy.ts` | Política de privacitat: fa servir els textos de l'app (`src/shared/app/i18n/messages/privacy.ts`) i hi afegeix només l'apartat sobre el web |
| `src/shared/app/` | Còpia dels fitxers de l'app que reutilitza la landing. No s'editen aquí: es generen amb `npm run sync:app` |
| `scripts/sync-app.mjs` | Script que fa aquesta còpia |
| `src/i18n/locales.ts` | Idiomes i URL de cada pàgina per idioma |
| `src/components/PhoneMock.astro` | Mòbil dibuixat amb HTML/CSS que imita la pantalla d'inici |
| `src/styles/global.css` | Colors «Paper i llima» (els mateixos que `src/theme/tokens.ts`), clar i fosc |
| `_headers` | Capçaleres de seguretat i memòria cau per a Cloudflare Pages (el build el copia a `dist/`) |
| `public/og.png` | Imatge per compartir a xarxes (1200×630) |

## Textos compartits amb l'app

La política és la mateixa que la de l'app. Quan canviïs els textos de privacitat o `legal.ts` a l'app, des d'aquest repo:

```bash
npm run sync:app                                  # llegeix ../pagaret (repos germans dins project.pagaret)
PAGARET_APP_DIR=/ruta/a/pagaret npm run sync:app  # si l'app és en una altra carpeta
```

I fes commit de `src/shared/app/`. Així el build no depèn de l'app i Cloudflare Pages només necessita aquest repositori.

## Desplegament a Cloudflare Pages

1. Cloudflare → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → aquest repositori.
2. Configuració de build:
   - *Framework preset*: Astro
   - *Build command*: `npm run build`
   - *Build output directory*: `dist`
   - Variable d'entorn `NODE_VERSION` = `24`
3. Cada push a `main` publica; les branques generen previsualitzacions a `<branca>.<projecte>.pages.dev/pagaret/`.
4. El build deixa els fitxers a `dist/pagaret/`, és a dir, amb els mateixos camins que a www.glamsw.com. Perquè
   `https://www.glamsw.com/pagaret/*` serveixi aquest projecte, cal una regla a www.glamsw.com que hi reenviï
   aquestes peticions **sense treure el prefix** `/pagaret` (per exemple, un Worker a la ruta
   `www.glamsw.com/pagaret*` que faci `fetch` a `https://<projecte>.pages.dev` amb el mateix camí).

Alternativa sense git: `npm run build && npx wrangler pages deploy dist --project-name pagaret-landing`.
