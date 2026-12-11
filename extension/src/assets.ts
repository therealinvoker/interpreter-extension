/**
 * Single replaceable place for extension image paths.
 * Swap the files on disk (or change these helpers) without hunting call sites.
 * No image bytes are changed here.
 */

export const iconColors = ['gray', 'green', 'blue', 'black', 'red'] as const
export type IconColor = (typeof iconColors)[number]

export const iconSizes = [16, 32, 48, 128] as const
export type IconSize = (typeof iconSizes)[number]

export type IconPathOptions = {
  color: IconColor
  size: IconSize
  /** Runtime action icons use a leading slash; manifest entries do not. */
  leadingSlash?: boolean
}

/** `icons/icon-<color>-<size>.png` (optional leading `/`). */
export function extensionIconPath({ color, size, leadingSlash = false }: IconPathOptions): string {
  const relative = `icons/icon-${color}-${size}.png`
  return leadingSlash ? `/${relative}` : relative
}

/** Size map for one color — shape expected by `chrome.action.setIcon`. */
export function extensionIconPaths(
  color: IconColor,
  { leadingSlash = true }: { leadingSlash?: boolean } = {},
): Record<'16' | '32' | '48' | '128', string> {
  return {
    '16': extensionIconPath({ color, size: 16, leadingSlash }),
    '32': extensionIconPath({ color, size: 32, leadingSlash }),
    '48': extensionIconPath({ color, size: 48, leadingSlash }),
    '128': extensionIconPath({ color, size: 128, leadingSlash }),
  }
}

/** Default toolbar / store icon color shipped in manifest.json. */
export const manifestIconColor: IconColor = 'gray'

/**
 * Inventory of packaged extension icons (copied into dist by vite).
 * Replace files in `extension/icons/`; keep these names.
 */
export function packagedIconFiles(): string[] {
  const files: string[] = []
  for (const color of iconColors) {
    for (const size of iconSizes) {
      files.push(extensionIconPath({ color, size, leadingSlash: false }))
    }
  }
  return files
}

/**
 * Chrome Web Store listing / promo images under `store-assets/`.
 * Not packaged into the extension; listed so a rename can swap them in one place.
 */
export const storeAssetFiles = [
  'store-assets/store-icon-128.png',
  'store-assets/chrome-store-screenshot-1280x800.png',
  'store-assets/chrome-store-screenshot-640x400.png',
  'store-assets/screenshot-1280x800.png',
  'store-assets/source-browser-screenshot.png',
  'store-assets/promo-marquee-1400x560.png',
  'store-assets/promo-small-440x280.png',
] as const

/** Snapshot of path helpers for identical-output / mutation tests. */
export function defaultAssetPaths() {
  return {
    manifestIcons: extensionIconPaths(manifestIconColor, { leadingSlash: false }),
    actionIcons: {
      connected: extensionIconPaths('green'),
      relayUnavailable: extensionIconPaths('gray'),
      connecting: extensionIconPaths('blue'),
      idle: extensionIconPaths('black'),
      restricted: extensionIconPaths('red'),
      extensionReplaced: extensionIconPaths('red'),
      tabError: extensionIconPaths('red'),
    },
    packagedIconFiles: packagedIconFiles(),
    storeAssetFiles: [...storeAssetFiles],
  }
}
