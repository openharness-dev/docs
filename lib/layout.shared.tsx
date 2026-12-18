import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appUrl, siteUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="font-semibold tracking-tight">
          OpenHarness <span className="font-mono text-xs uppercase text-fd-muted-foreground">Docs</span>
        </span>
      ),
      url: '/',
    },
    links: [
      { text: 'Open the app', url: appUrl, external: true },
      { text: 'openharness.tech', url: siteUrl, external: true },
    ],
    githubUrl: 'https://github.com/openharness-dev/openharness',
  };
}
