import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'
import { appName, gitConfig, withBasePath } from './shared'

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2">
          <img
            src={withBasePath('/img/logo.svg')}
            alt=""
            className="size-8"
          />
          {appName}
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      { text: 'Getting Started', url: '/docs/intro' },
      { text: 'Bod CLI', url: '/docs/bod' },
      { text: 'ESLint Config', url: '/docs/eslint-config' },
      { text: 'StyleLint Config', url: '/docs/stylelint-config' },
      {
        text: 'ESLint Config Report',
        url: 'https://tazimi.dev/bod/eslint',
        external: true,
      },
    ],
  }
}
