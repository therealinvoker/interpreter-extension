import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { defineConfig, normalizePath, type Plugin } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { brand, defaultDisplayCopy } from './src/brand'
import { extensionIconPaths, manifestIconColor } from './src/assets'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const copy = defaultDisplayCopy()
const manifestIcons = extensionIconPaths(manifestIconColor, { leadingSlash: false })

// Bundle the playwriter package version into the extension so it can report
// which playwriter version it was built against. CLI/MCP use this to warn
// when the extension is outdated.
const playwriterPkg = JSON.parse(readFileSync(resolve(__dirname, '../playwriter/package.json'), 'utf-8'))

const defineEnv: Record<string, string> = {
  'process.env.PLAYWRITER_PORT': JSON.stringify(process.env.PLAYWRITER_PORT || '19988'),
  __PLAYWRITER_VERSION__: JSON.stringify(playwriterPkg.version),
  __PLAYWRITER_OPEN_WELCOME_PAGE__: JSON.stringify(process.env.PLAYWRITER_OPEN_WELCOME_PAGE !== '0'),
}
if (process.env.TESTING) {
  defineEnv['import.meta.env.TESTING'] = 'true'
}

// Allow tests to build per-port extension outputs to avoid parallel run conflicts.
const outDir = process.env.PLAYWRITER_EXTENSION_DIST || 'dist'
const copySource = (relativePath: string) => normalizePath(resolve(__dirname, relativePath))

function applyBrandPlaceholders(html: string): string {
  return html
    .replaceAll('__BRAND_NAME__', brand.name)
    .replaceAll('__BRAND_EXTENSION_NAME__', copy.extensionName)
    .replaceAll('__BRAND_WELCOME_LABEL__', copy.welcomeLabel)
    .replaceAll('__BRAND_WELCOME_HEADING__', copy.welcomeHeading)
    .replaceAll('__BRAND_WELCOME_LEAD__', copy.welcomeLead)
    .replaceAll('__BRAND_WELCOME_OPEN_APP__', copy.welcomeOpenApp)
    .replaceAll('__BRAND_WELCOME_DOWNLOAD_TEXT__', copy.welcomeDownloadLinkText)
    .replaceAll('__BRAND_WELCOME_DOWNLOAD_HREF__', copy.welcomeDownloadHref)
    .replaceAll('__BRAND_WELCOME_SEE_AND_USE__', copy.welcomeSeeAndUse)
    .replaceAll('__BRAND_WELCOME_CONNECT_TAB__', copy.welcomeConnectTab)
}

function brandHtmlPlugin(): Plugin {
  return {
    name: 'brand-html',
    transformIndexHtml(html) {
      return applyBrandPlaceholders(html)
    },
  }
}

export default defineConfig({
  plugins: [
    brandHtmlPlugin(),
    viteStaticCopy({
      targets: [
        {
          // vite-plugin-static-copy expects POSIX-style glob paths on Windows.
          src: copySource('icons/icon-*.png'),
          dest: 'icons',
        },
        {
          src: copySource('icons/GENERATED-FROM-APP-ICON.txt'),
          dest: 'icons',
        },

        {
          src: copySource('manifest.json'),
          dest: '.',
          transform: (content) => {
            const manifest = JSON.parse(content)

            // Display strings come from the brand module so a rename is one flip.
            manifest.name = copy.extensionName
            manifest.description = copy.extensionDescription
            if (manifest.action) {
              manifest.action.default_title = copy.actionDefaultTitle
              manifest.action.default_icon = manifestIcons
            }
            manifest.icons = manifestIcons


            // Only include tabs permission during testing
            if (process.env.TESTING) {
              if (!manifest.permissions.includes('tabs')) {
                manifest.permissions.push('tabs')
              }
            }

            // Inject key for stable extension ID in dev/test builds (not production)
            // This ensures all developers get the same extension ID: pebbngnfojnignonigcnkdilknapkgid
            if (!process.env.PRODUCTION) {
              manifest.key =
                'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwCJoq5UYhOo5x8s50pVBUHjQ8idyUHnZFDj1JspWJPe6kvM7RFIaE/y5WTAH05kuK0R7v/ipcGA4ywA5wKdPKHZzkl5xstlNPj0Ivu4CqLobU7eY5G3k3Gq7wql2pbwb/A8Nat4VLbfBjQLA6TGWd3LQOHS6M0B3AvrtEw7DLDUdGKh4SCLewCbdlDIzpXQwKOzrRPyLFBwj9eEeITy5aNwJ9r9JMNBvACVZiRCHsGI6DufU+OiIO232l/8OoNNt6kdTMyNgiqOogFApXPJwREUwZHGqjXD3s6bXiBIQtwkNyZfemHKkxj6g/fhCV2EMgTY6+ikQEY1gEJMrRVmcYQIDAQAB'
            }

            return JSON.stringify(manifest, null, 2)
          },
        },
      ],
    }),
  ],

  build: {
    outDir,
    emptyOutDir: true,
    minify: false,
    rollupOptions: {
      input: {
        background: resolve(__dirname, 'src/background.ts'),
        welcome: resolve(__dirname, 'src/welcome.html'),
      },
      output: {
        entryFileNames: '[name].js',
        format: 'es',
      },
    },
  },
  define: defineEnv,
})
