import type { Route } from './+types/home'
import { buttonVariants } from 'fumadocs-ui/components/ui/button'
import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { baseOptions } from '@/lib/layout.shared'
import { appName, withBasePath } from '@/lib/shared'

const currentYear = new Date().getFullYear()
const footerLinkClassName = 'transition-colors hover:text-fd-primary'

export function meta(): Route.MetaDescriptors {
  return [
    { title: `${appName} - Boilerplate CLI App` },
    { name: 'description', content: 'Boilerplate CLI App' },
  ]
}

export default function Home() {
  return (
    <HomeLayout {...baseOptions()}>
      <div
        className={cn(
          'relative flex flex-1 flex-col items-center justify-center overflow-hidden',
          'bg-fd-background bg-[linear-gradient(var(--color-fd-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-fd-border)_1px,transparent_1px)] bg-[size:60px_60px]',
          'px-4 py-8 text-center min-[966px]:px-8 min-[966px]:py-24',
          'before:pointer-events-none before:absolute before:inset-0 before:content-[""]',
          'before:bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,color-mix(in_oklch,var(--color-fd-primary)_15%,transparent),transparent)]',
        )}
      >
        <div className="relative z-10 flex flex-col items-center">
          <img
            src={withBasePath('/img/logo.svg')}
            alt=""
            className="mb-6 size-20"
          />
          <h1 className="m-0 text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-fd-foreground">
            {appName}
          </h1>
          <p className="mb-8 mt-4 text-[clamp(1.125rem,3vw,1.75rem)] text-fd-muted-foreground">
            Boilerplate CLI App
          </p>
          <div className="flex items-center justify-center">
            <Link
              className={cn(
                buttonVariants({ variant: 'primary' }),
                'rounded-full px-7 py-3 text-base font-semibold',
              )}
              to="/docs/intro"
            >
              Getting Started - 5min ⏱️
            </Link>
          </div>
        </div>
      </div>
      <footer className="relative z-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-fd-border px-4 py-6 text-sm text-fd-muted-foreground">
        <span>
          Copyright ©
          {' '}
          {currentYear}
          {' '}
          Sabertaz.
        </span>
        <nav className="flex gap-4">
          <a
            className={footerLinkClassName}
            href="https://github.com/sabertaz/bod"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className={footerLinkClassName}
            href="https://x.com/sabertaz"
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
          <a className={footerLinkClassName} href="mailto:sabertazimi@gmail.com">
            Email
          </a>
        </nav>
      </footer>
    </HomeLayout>
  )
}
