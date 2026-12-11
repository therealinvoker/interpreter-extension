/**
 * Proves the built extension still ships today's Bolt / trybolt.ai display
 * copy when brand defaults are unchanged. Runs after vite build.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { brand, defaultDisplayCopy } from '../src/brand'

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

// Explicit lock against today's shipped strings (same contract as the unit test).
if (
  brand.name !== 'Bolt' ||
  brand.slug !== 'bolt' ||
  brand.domain !== 'trybolt.ai' ||
  brand.url !== 'https://trybolt.ai' ||
  copy.extensionName !== 'Bolt Browser Connector' ||
  copy.welcomeDownloadHref !== 'https://trybolt.ai/download' ||
  copy.agentTabGroupTitle !== 'Bolt Agent'
) {
  fail('default brand values drifted from current Bolt / trybolt.ai')
}

console.log('check-brand-output: ok (manifest, welcome, background match current Bolt defaults)')
