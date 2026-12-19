import { defineConfig } from 'astro/config'
export default defineConfig({
  site: 'https://webporto-alpha-six.vercel.app',
  output: 'static',
  devToolbar: { enabled: false },
  vite: { define: { __STUDY__: false, __COUNT__: 'null' } },
})
