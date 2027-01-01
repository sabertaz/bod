import { llms, loader } from 'fumadocs-core/source'
import { defineDocs } from 'fumadocs-mdx/macro'
import { docsRoute, withBasePath } from './shared'

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    lastModified: true,
  },
})

export const docsClient = docs.client()

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
})

export const docsLlms = llms(source, {
  renderPage: async page => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
  renderUrl: (item) => {
    const url = /^\/.*\.md$/.test(item.url)
      ? `/llms.mdx${item.url}`
      : item.url
    return withBasePath(url)
  },
})
