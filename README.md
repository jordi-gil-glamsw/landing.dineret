# Dineret · web de presentació

Landing estàtica de Dineret feta amb [Astro](https://astro.build), publicada a https://glamsw.com/dineret/,
en català (`/dineret/`), castellà (`/dineret/es/`) i anglès (`/dineret/en/`),
amb la política de privacitat i la pàgina de suport que demanen l'App Store i Google Play.
És un repositori independent. Reutilitza tres fitxers de l'app (textos de la política de privacitat i `src/config/legal.ts`),
que en té una còpia a `src/shared/app/` (vegeu «Textos compartits amb l'app»).

```bash
npm install
npm run dev      # http://localhost:4321/dineret/
npm run build    # genera dist/dineret/ (i copia _headers a dist/)
npm run check    # comprovació de tipus
npm run sync:app # torna a copiar els textos compartits des de ../dineret
```

## Abans de publicar

Omple `src/config.ts`:

- `site` i `base`: el domini (`https://glamsw.com`) i el subdirectori (`/dineret`). Canònics, hreflang i
  sitemap en depenen. Tots els enllaços interns passen per `withBase` (no escriguis camins `/…` a mà).
  No hi ha `robots.txt`: ha de ser a l'arrel de glamsw.com, que ha d'incloure
  `Sitemap: https://glamsw.com/dineret/sitemap-index.xml`.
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
| `_headers` | Capçaleres de seguretat i memòria cau en format de Cloudflare Pages (el build el copia a `dist/`). Al servidor actual les posa l'nginx (vegeu «Desplegament») |
| `public/og.png` | Imatge per compartir a xarxes (1200×630) |

## Textos compartits amb l'app

La política és la mateixa que la de l'app. Quan canviïs els textos de privacitat o `legal.ts` a l'app, des d'aquest repo:

```bash
npm run sync:app                                  # llegeix ../dineret (repos germans dins project.dineret)
DINERET_APP_DIR=/ruta/a/dineret npm run sync:app  # si l'app és en una altra carpeta
```

I fes commit de `src/shared/app/`. Així el build no depèn de l'app i només necessita aquest repositori.

## Desplegament

La landing es publica al servidor de glamsw.com (nginx), igual que `/mywarehouse/`. El domini principal no passa
pel proxy de Cloudflare, de manera que no hi serveixen ni Cloudflare Pages ni rutes de Worker.

1. `npm run build` (Node 24). Els fitxers queden a `dist/dineret/`, amb els mateixos camins que a glamsw.com.
2. Copia el contingut de `dist/dineret/` a la carpeta que l'nginx serveix com a `/dineret/`, substituint-ne tot
   el contingut (els noms de `_astro/` canvien a cada build). `dist/_headers` no es copia: és per a Cloudflare.
3. Configuració de l'nginx (dins del `server` de glamsw.com), una sola vegada:

   ```nginx
   location = /dineret { return 301 /dineret/; }

   location /dineret/ {
       root /ruta/del/web;                    # la carpeta que conté dineret/
       try_files $uri $uri/ =404;
       error_page 404 /dineret/404.html;

       # Les mateixes capçaleres que _headers
       add_header X-Content-Type-Options nosniff always;
       add_header Referrer-Policy strict-origin-when-cross-origin always;
       add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), interest-cohort=()" always;
       add_header X-Frame-Options DENY always;
   }

   location /dineret/_astro/ {
       root /ruta/del/web;
       add_header Cache-Control "public, max-age=31536000, immutable" always;
       add_header X-Content-Type-Options nosniff always;
   }
   ```

   **Amb Docker** (en lloc dels passos 1–3): `docker compose up -d --build` construeix la landing i la serveix amb
   el seu propi nginx a `http://127.0.0.1:8081/dineret/` (port canviable amb `LANDING_PORT`; la configuració és a
   `docker/`, amb les mateixes capçaleres i la pàgina 404). Per publicar una versió nova, `git pull` i la mateixa
   ordre. Si el contenidor corre en una altra màquina que l'nginx, crea-hi un `.env` amb `LANDING_BIND=0.0.0.0`
   (o la IP de la xarxa interna) i a `proxy_pass` posa la IP d'aquella màquina en lloc de `127.0.0.1`.
   L'nginx de glamsw.com només hi ha de reenviar `/dineret/`, **sense barra final** a `proxy_pass` perquè
   conservi el prefix:

   ```nginx
   location /dineret {
       proxy_pass http://127.0.0.1:8081;
       proxy_set_header Host $host;
       proxy_set_header X-Forwarded-Proto $scheme;
   }
   ```

4. Comprova que `https://glamsw.com/dineret/` i `https://glamsw.com/dineret/sitemap-index.xml` responen 200, i
   que el `robots.txt` de glamsw.com inclou `Sitemap: https://glamsw.com/dineret/sitemap-index.xml`.
