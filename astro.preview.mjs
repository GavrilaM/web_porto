import { defineConfig } from 'astro/config'
import base from './astro.config.mjs'
const count = process.env.STUDY_COUNT
if (count && !['0', '1', '3', '6', '12'].includes(count)) throw Error('Invalid fixture size')
export default defineConfig({
  ...base,
  outDir: count ? '.local/fixture' : '.preview',
  publicDir: 'src/demo/public',
  vite: {
    define: { __STUDY__: true, __COUNT__: count ? Number(count) : 'null' },
    // Keep research checkouts, captures and generated HTML out of the HMR watcher.
    server: {
      watch: {
        ignored: ['**/.local/**', '**/.agents/**', '**/.preview/**', '**/docs/**', '**/dist/**'],
      },
    },
  },
  redirects: { '/a': '/', '/c': '/archive/' },
  integrations: [
    {
      name: 'portfolio-preview',
      hooks: {
        'astro:config:setup': ({ injectRoute }) => {
          injectRoute({ pattern: '/archive', entrypoint: './src/views/c.astro' })
        },
      },
    },
  ],
})
