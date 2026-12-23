/**
 * Site-wide settings. Fill these in before going live.
 *
 * - `site` + `base`: the landing lives at https://glamsw.com/dineret/ (canonical links, hreflang and the
 *   sitemap use them). Every internal link goes through `withBase`, and the build is written to
 *   dist/dineret/ so the files sit at the same paths as on the public site.
 * - `webAppUrl`: the production web app (Cloudflare Pages).
 * - `appStoreUrl` / `playStoreUrl`: store listings of the published apps. Set one to null to show a
 *   "coming soon" badge instead of a link.
 * - `poweredByUrl`: where the "Powered by Glam Software" footer badge links to (Glam Apps badge guide,
 *   v1.7). The guide's URL is still provisional (glam.example/apps): swap it when Glam publishes the real one.
 * - Contact email, controller name and the policy date come from the app (src/config/legal.ts),
 *   so they're filled in in one place for both.
 */
import { legal } from './shared/app/config/legal.ts';

export const config = {
  site: 'https://glamsw.com',
  base: '/dineret',
  webAppUrl: 'https://dineret.glamsw.com',
  appStoreUrl: 'https://apps.apple.com/es/app/dineret/id6843147315' as string | null,
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.glamsw.dineret.app' as string | null,
  poweredByUrl:
    'https://glam.example/apps?utm_source=dineret&utm_medium=powered-by&utm_campaign=glam-apps',
  contactEmail: legal.contactEmail as string,
  controllerName: legal.controllerName as string,
  privacyUpdatedAt: legal.updatedAt as string,
};

/** A path inside the landing ('/privacitat/') as served under `base` ('/dineret/privacitat/'). */
export const withBase = (path: string) => `${config.base}${path}`;
