/** Canonical origin of the public site. Set NEXT_PUBLIC_SITE_URL to override (previews, staging). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.kscene.xyz').replace(/\/$/, '');
