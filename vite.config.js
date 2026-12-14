import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import {
  COURSE_NAMES,
  PAGE_SEO_OVERRIDES,
  SITE_ORIGIN,
  getPageSeoMetadata,
} from './src/components/seo/pageSeoMetadata.js'

const serviceWorkerTemplate = readFileSync(
  new URL('./src/pwa/service-worker.js', import.meta.url),
  'utf8',
)
const apiProxyTarget = 'https://matekk-website1.vercel.app'

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function replaceSeoTag(html, pattern, replacement, tagName) {
  if (!pattern.test(html)) {
    throw new Error(`Could not find the ${tagName} tag in the built index.html.`)
  }
  return html.replace(pattern, replacement)
}

function getSitemapRoutes() {
  const sitemap = readFileSync(resolve('public/sitemap.xml'), 'utf8')
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, location]) => location.trim())

  if (!locations.length) {
    throw new Error('The sitemap does not contain any page URLs.')
  }

  return [...new Set(locations.map((location) => {
    const url = new URL(location)
    if (url.origin !== SITE_ORIGIN || url.search || url.hash) {
      throw new Error(`Sitemap URL must be a canonical URL on ${SITE_ORIGIN}: ${location}`)
    }
    return url.pathname
  }))]
}

function normalizeRouteSource(source) {
  return source.replace(/\\\+/g, '+')
}

function staticRouteSeo() {
  return {
    name: 'matekk-static-route-seo',
    apply: 'build',
    writeBundle() {
      const outputDirectory = resolve('dist')
      const template = readFileSync(resolve(outputDirectory, 'index.html'), 'utf8')
      const vercelConfig = JSON.parse(readFileSync(resolve('vercel.json'), 'utf8'))
      const routes = [...new Set([
        ...getSitemapRoutes(),
        ...Object.keys(PAGE_SEO_OVERRIDES),
      ])]

      routes.filter((route) => route !== '/').forEach((route) => {
        if (!COURSE_NAMES[route] && !PAGE_SEO_OVERRIDES[route]) {
          throw new Error(`Sitemap route has no page-specific SEO title: ${route}`)
        }

        const rewrite = vercelConfig.rewrites.find((entry) =>
          normalizeRouteSource(entry.source) === route,
        )
        if (rewrite?.destination !== `${route}/index.html`) {
          throw new Error(`Vercel must rewrite ${route} to ${route}/index.html.`)
        }

        const { canonicalUrl, description, keywords, title } = getPageSeoMetadata(route)
        let html = template
        html = replaceSeoTag(
          html,
          /<title>[\s\S]*?<\/title>/,
          `<title>${escapeHtml(title)}</title>`,
          'title',
        )
        html = replaceSeoTag(
          html,
          /<meta\s+name="description"[\s\S]*?>/,
          `<meta name="description" content="${escapeHtml(description)}" />`,
          'description',
        )
        html = replaceSeoTag(
          html,
          /<meta\s+name="keywords"[\s\S]*?>/,
          `<meta name="keywords" content="${escapeHtml(keywords)}" />`,
          'keywords',
        )
        html = replaceSeoTag(
          html,
          /<meta\s+property="og:title"[\s\S]*?>/,
          `<meta property="og:title" content="${escapeHtml(title)}" />`,
          'Open Graph title',
        )
        html = replaceSeoTag(
          html,
          /<meta\s+property="og:description"[\s\S]*?>/,
          `<meta property="og:description" content="${escapeHtml(description)}" />`,
          'Open Graph description',
        )
        html = replaceSeoTag(
          html,
          /<meta\s+property="og:url"[\s\S]*?>/,
          `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
          'Open Graph URL',
        )
        html = replaceSeoTag(
          html,
          /<link\s+rel="canonical"[\s\S]*?>/,
          `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
          'canonical link',
        )

        const outputPath = resolve(outputDirectory, route.slice(1), 'index.html')
        mkdirSync(dirname(outputPath), { recursive: true })
        writeFileSync(outputPath, html)
      })
    },
  }
}

function moduleOfflineSupport() {
  return {
    name: 'matekk-module-offline-support',
    apply: 'build',
    generateBundle(_options, bundle) {
      const assetsBySource = new Map()
      const assetsByName = new Map()
      Object.values(bundle).forEach((output) => {
        if (output.type !== 'asset') return
        assetsByName.set(output.name, output.fileName)
        const sourceNames = output.originalFileNames || []
        sourceNames.forEach((sourceName) => {
          assetsBySource.set(resolve(sourceName), output.fileName)
        })
      })

      const moduleAssetFiles = new Set()
      const visitedModules = new Set()
      const visitModule = (id) => {
        if (visitedModules.has(id) || id.includes('/node_modules/')) return
        visitedModules.add(id)
        const moduleInfo = this.getModuleInfo(id)
        if (!moduleInfo) return

        moduleInfo.importedIds.forEach((importedId) => {
          const sourceId = importedId.split('?')[0]
          const emittedAsset = assetsBySource.get(resolve(sourceId))
            || assetsByName.get(basename(sourceId))
          if (emittedAsset) {
            moduleAssetFiles.add(emittedAsset)
            return
          }
          if (/[\\/]src[\\/]/.test(sourceId)) visitModule(sourceId)
        })
      }
      Array.from(this.getModuleIds())
        .filter((id) => /[\\/]src[\\/]pages[\\/]modules[\\/]/.test(id))
        .filter((id) => !/(?:quiz|exam)/i.test(basename(id)) || /[\\/]ccnaOfflineExamQuestions\.js$/i.test(id))
        .forEach(visitModule)

      const offlineExhibitFiles = Object.values(bundle)
        .filter((output) => output.type === 'asset')
        .filter((output) => (output.originalFileNames || []).some((sourceName) => (
          /[\\/](?:assets[\\/](?:ccna-offline-exams-images|ccna-after-exhibits|ccna-exam)|sy0-exhibits|network-exhibits)[\\/]/i.test(sourceName)
        )))
        .map((output) => output.fileName)
      const precacheFiles = [
        ...Object.keys(bundle).filter((fileName) => (
          fileName === 'index.html'
          || /\.(?:js|css|woff2?|ttf|otf|eot)$/i.test(fileName)
          || moduleAssetFiles.has(fileName)
        )),
        ...offlineExhibitFiles,
        'manifest.webmanifest',
        'icons/matekk-icon.svg',
      ]
      const sortedPrecacheFiles = [...new Set(precacheFiles)].sort()
      const buildId = createHash('sha256')
        .update(Date.now().toString())
        .update(sortedPrecacheFiles.map((fileName) => {
          const output = bundle[fileName]
          if (!output) return fileName
          const content = output.type === 'chunk' ? output.code : output.source
          return `${fileName}\n${content}`
        }).join('\n'))
        .digest('hex')
        .slice(0, 12)
      const serviceWorker = serviceWorkerTemplate
        .replace('__BUILD_ID__', buildId)
        .replace("JSON.parse('[]')", `JSON.parse(${JSON.stringify(JSON.stringify(sortedPrecacheFiles))})`)

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: serviceWorker,
      })
    },
  }
}

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
    moduleOfflineSupport(),
    staticRouteSeo(),
  ],
  
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
    minify: 'esbuild',
    target: 'esnext',
    cssCodeSplit: true,
    
    rollupOptions: {
      input: {
        index: resolve('index.html'),
      },
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'react-router': ['react-router-dom'],
          'react-icons': ['react-icons'],
          'lucide-react': ['lucide-react'],
          'emailjs': ['@emailjs/browser', 'emailjs-com'],
          'captcha': ['@hcaptcha/react-hcaptcha'],
          'utils': ['dompurify'],
        },
        
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          let extType = info[info.length - 1];
          
          if (/png|jpe?g|svg|gif|tiff|bmp|ico|webp|avif/i.test(extType)) {
            return `assets/images/[name]-[hash][extname]`;
          }
          if (/woff|woff2|eot|ttf|otf/i.test(extType)) {
            return `assets/fonts/[name]-[hash][extname]`;
          }
          if (extType === 'css') {
            return `assets/css/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
        
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
    
    assetsInlineLimit: 4096,
    reportCompressedSize: true,
  },
  
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'react-icons',
      'lucide-react',
      '@emailjs/browser',
      'dompurify',
    ],
  },
  
  server: {
    port: 5173,
    host: true,
    open: true,
    cors: true,
    strictPort: false,
    proxy: {
      '/api': {
        target: apiProxyTarget,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyRequest) => {
            proxyRequest.removeHeader('origin')
          })
        },
      },
    },
    hmr: {
      overlay: true,
    },
  },
  
  preview: {
    port: 4173,
    host: true,
    open: true,
    strictPort: false,
    headers: {
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  },
  
  esbuild: {
    logOverride: { 'this-is-undefined-in-esm': 'silent' },
    drop: ['console', 'debugger'],
  },
})
