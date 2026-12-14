/**
 * Proves built output still embeds today's wire + icon path defaults.
 * Runs after vite build (alongside check-brand-output).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { agentWorkingIndicatorId, defaultWireDerived, wire } from '../src/wire'
import { defaultAssetPaths, extensionIconPaths, manifestIconColor } from '../src/assets'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = process.env.PLAYWRITER_EXTENSION_DIST || 'dist'
const distRoot = path.resolve(__dirname, '..', outDir)

function fail(message: string): never {
  console.error(`check-wire-assets-output: ${message}`)
  process.exit(1)
}

const derived = defaultWireDerived()
if (
  wire.routePrefix !== 'bowline' ||
  wire.headerPrefix !== 'x-bowline-' ||
  wire.envPrefix !== 'BOWLINE_' ||
  wire.urlScheme !== 'bowline' ||
  wire.lanePrefix !== 'bowline' ||
  derived.agentWorkingIndicatorId !== '__bowline-agent-working-indicator'
) {
  fail('wire defaults drifted from today\'s Bolt values')
}

const manifestPath = path.join(distRoot, 'manifest.json')
if (!fs.existsSync(manifestPath)) {
  fail(`missing ${manifestPath}`)
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as {
  icons?: Record<string, string>
  action?: { default_icon?: Record<string, string> }
}
const expectedManifestIcons = extensionIconPaths(manifestIconColor, { leadingSlash: false })
if (JSON.stringify(manifest.icons) !== JSON.stringify(expectedManifestIcons)) {
  fail(`manifest.icons mismatch: ${JSON.stringify(manifest.icons)}`)
}
if (JSON.stringify(manifest.action?.default_icon) !== JSON.stringify(expectedManifestIcons)) {
  fail('manifest.action.default_icon mismatch')
}

const background = fs.readFileSync(path.join(distRoot, 'background.js'), 'utf8')
if (!background.includes(agentWorkingIndicatorId())) {
  fail('background.js missing agent working indicator id')
}
// Icon paths are built at runtime from the assets helper (template literal),
 // so assert the helper + color call sites rather than fully expanded paths.
if (!background.includes('icons/icon-${color}-${size}.png')) {
  fail('background.js missing extensionIconPath template')
}
for (const color of ['green', 'gray', 'blue', 'black', 'red'] as const) {
  if (!background.includes(`extensionIconPaths("${color}")`)) {
    fail(`background.js missing extensionIconPaths("${color}")`)
  }
}

const assets = defaultAssetPaths()
if (assets.actionIcons.idle['128'] !== '/icons/icon-black-128.png') {
  fail('asset helper idle icon drifted')
}

console.log('check-wire-assets-output: ok (wire + icon paths match current Bolt defaults)')
