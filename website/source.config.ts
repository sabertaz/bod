import { remarkDirectiveAdmonition } from 'fumadocs-core/mdx-plugins'
import { defineConfig } from 'fumadocs-mdx/config'
import rehypeKatex from 'rehype-katex'
import remarkDirective from 'remark-directive'
import remarkMath from 'remark-math'

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkMath, remarkDirective, remarkDirectiveAdmonition],
    // Keep KaTeX before the syntax highlighter.
    rehypePlugins: v => [rehypeKatex, ...v],
  },
})
