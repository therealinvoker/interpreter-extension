/**
 * Proves the built extension ships the display copy from src/brand.ts.
 * Runs after vite build.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { brand, defaultDisplayCopy, legacyBrandName } from '../src/brand'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = process.env.PLAYWRITER_EXTENSION_DIST || 'dist'
const distRoot = path.resolve(__dirname, '..', outDir)
const copy = defaultDisplayCopy()

function fail(message: string): never {
  console.error(`check-brand-output: ${message}`)
  process.exit(1)
}

const manifestPath = path.join(distRoot, 'manifest.json')
if (!fs.existsSync(manifestPath)) {
  fail(`missing ${manifestPath}`)
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as {
  name?: string
  description?: string
  action?: { default_title?: string }
}

if (manifest.name !== copy.extensionName) {
  fail(`manifest.name was ${JSON.stringify(manifest.name)}`)
}
if (manifest.description !== copy.extensionDescription) {
  fail('manifest.description mismatch')
}
if (manifest.action?.default_title !== copy.actionDefaultTitle) {
  fail('manifest.action.default_title mismatch')
}

const welcomePath = path.join(distRoot, 'src', 'welcome.html')
const welcome = fs.readFileSync(welcomePath, 'utf8')
if (welcome.includes('__BRAND_')) {
  fail('welcome.html still contains brand placeholders')
}
for (const needle of [
  copy.welcomeLabel,
  copy.welcomeHeading,
  copy.welcomeLead,
  copy.welcomeOpenApp,
  copy.welcomeDownloadLinkText,
  copy.welcomeDownloadHref,
  copy.welcomeSeeAndUse,
  copy.welcomeConnectTab,
]) {
  if (!welcome.includes(needle)) {
    fail(`welcome.html missing ${JSON.stringify(needle)}`)
  }
}

const background = fs.readFileSync(path.join(distRoot, 'background.js'), 'utf8')
if (
  !background.includes(`name: "${brand.name}"`) ||
  !background.includes(`slug: "${brand.slug}"`) ||
  !background.includes(`domain: "${brand.domain}"`) ||
  !background.includes(`url: "${brand.url}"`)
) {
  fail('background.js is missing brand default identity literals')
}

// The user-facing surfaces never show the previous name.
const legacyWord = new RegExp(`\\b${legacyBrandName}\\b`)
for (const [label, text] of [['manifest.json', JSON.stringify(manifest)], ['welcome.html', welcome]] as const) {
  if (legacyWord.test(text)) {
    fail(`${label} still mentions ${legacyBrandName}`)
  }
}

console.log(`check-brand-output: ok (manifest, welcome, background match the ${brand.name} defaults)`)
