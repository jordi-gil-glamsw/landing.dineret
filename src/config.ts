/**
 * Site-wide settings. Fill these in before going live.
 *
 * - `site` + `base`: the landing lives at https://www.glamsw.com/pagaret/ (canonical links, hreflang and the
 *   sitemap use them). Every internal link goes through `withBase`, and the build is written to
 *   dist/pagaret/ so the files sit at the same paths as on the public site.
 * - `webAppUrl`: the production web app (Cloudflare Pages).
 * - `appStoreUrl` / `playStoreUrl`: leave null until the apps are published; the page then shows
 *   "coming soon" badges instead of links.
 * - Contact email, controller name and the policy date come from the app (src/config/legal.ts),
 *   so they're filled in in one place for both.
 */
import { legal } from './shared/app/config/legal.ts';

export const config = {
  site: 'https://www.glamsw.com',
  base: '/pagaret',
  webAppUrl: 'https://pagaret.glamsw.com',
  appStoreUrl: null as string | null,
  playStoreUrl: null as string | null,
  contactEmail: legal.contactEmail as string,
  controllerName: legal.controllerName as string,
  privacyUpdatedAt: legal.updatedAt as string,
};

/** A path inside the landing ('/privacitat/') as served under `base` ('/pagaret/privacitat/'). */
export const withBase = (path: string) => `${config.base}${path}`;
