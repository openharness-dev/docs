import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'OpenHarness Docs';
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';

// Where these pages live, for "Edit on GitHub".
export const gitConfig = {
  user: 'openharness-dev',
  repo: 'docs',
  branch: 'main',
};

export const siteUrl = 'https://openharness.tech';
export const appUrl = 'https://app.openharness.tech';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
