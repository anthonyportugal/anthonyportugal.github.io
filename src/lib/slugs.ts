import type { Lang } from '../i18n/ui.ts';

/** Strips the `<lang>/` folder prefix and any `.md` extension from a content entry id. */
export function projectSlug(id: string): string {
  return id.replace(/^[a-z]{2}\//, '').replace(/\.md$/, '');
}

/** Localized URL for a case study page; English is served unprefixed. */
export function caseStudyUrl(lang: Lang, id: string): string {
  const slug = projectSlug(id);
  return lang === 'en' ? `/work/${slug}/` : `/${lang}/work/${slug}/`;
}
