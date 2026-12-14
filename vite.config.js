import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import { pages } from './src/pages.js'
import { contact } from './server/contact.js'

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  function registerContact(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] !== '/api/contact') return next()
      return contact(req, res, env)
    })
  }

  return {
    root: '.site',
    publicDir: resolve('public'),
    appType: 'mpa',
    plugins: [{
      name: 'infibyte-contact',
      configureServer: registerContact,
      configurePreviewServer: registerContact,
    }],
    build: {
      outDir: resolve('dist'),
      emptyOutDir: true,
      rollupOptions: {
        input: pages.map(({ path }) => resolve('.site', path === '/404.html' ? '404.html' : path.slice(1) + 'index.html')),
      },
    },
  }
})
