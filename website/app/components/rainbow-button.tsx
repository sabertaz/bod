import type { LinkProps } from 'react-router'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'

const rainbowButtonClassName = cn(
  'group relative inline-flex shrink-0 cursor-pointer animate-rainbow items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold outline-none',
  'border-0 text-white dark:text-fd-background',
  'bg-[linear-gradient(#121213,#121213),linear-gradient(#121213_50%,rgba(18,18,19,0.6)_80%,rgba(18,18,19,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))] bg-size-[200%]',
  '[background-clip:padding-box,border-box,border-box] bg-origin-border [border:calc(0.125rem)_solid_transparent]',
  'before:absolute before:bottom-[-20%] before:left-1/2 before:z-0 before:h-1/5 before:w-3/5 before:-translate-x-1/2 before:animate-rainbow before:bg-[linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))] before:filter-[blur(0.75rem)]',
  'dark:bg-[linear-gradient(#fff,#fff),linear-gradient(#fff_50%,rgba(255,255,255,0.6)_80%,rgba(0,0,0,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]',
  'focus-visible:ring-[3px] focus-visible:ring-fd-ring/50',
)

export function RainbowButton({ className, ...props }: LinkProps) {
  return <Link className={cn(rainbowButtonClassName, className)} {...props} />
}
