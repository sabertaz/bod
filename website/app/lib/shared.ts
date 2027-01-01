import { createGetUrl } from 'fumadocs-core/source'
import { basePath } from './base'

export { basePath }

export const appName = 'Bod'
export const docsRoute = '/docs'
export const docsImageRoute = '/og/docs'

export const gitConfig = {
  user: 'sabertaz',
  repo: 'bod',
  branch: 'main',
}

const getImageUrl = createGetUrl(docsImageRoute)

export function withBasePath(path: string) {
  if (/^[a-z][\d+.a-z-]*:/i.test(path) || path.startsWith('//'))
    return path
  return `${basePath}${path.startsWith('/')
    ? path
    : `/${path}`}`
}

export function getPageImageUrl(page: { slugs: string[], locale?: string }) {
  const segments = [...page.slugs, 'image.webp']

  return {
    segments,
    url: getImageUrl(segments, page.locale),
  }
}
