import { describe, expect, test } from 'vitest'
import {
  defaultAssetPaths,
  extensionIconPath,
  extensionIconPaths,
  iconColors,
  iconSizes,
  manifestIconColor,
  packagedIconFiles,
  storeAssetFiles,
} from './assets'

describe('assets defaults', () => {
  test('should keep today\'s packaged icon paths byte-stable', () => {
    expect(manifestIconColor).toBe('gray')
    expect(extensionIconPaths('green')).toEqual({
      '16': '/icons/icon-green-16.png',
      '32': '/icons/icon-green-32.png',
      '48': '/icons/icon-green-48.png',
      '128': '/icons/icon-green-128.png',
    })
    expect(extensionIconPaths('gray', { leadingSlash: false })).toEqual({
      '16': 'icons/icon-gray-16.png',
      '32': 'icons/icon-gray-32.png',
      '48': 'icons/icon-gray-48.png',
      '128': 'icons/icon-gray-128.png',
    })
    expect(packagedIconFiles()).toHaveLength(iconColors.length * iconSizes.length)
    expect(packagedIconFiles()[0]).toBe('icons/icon-gray-16.png')
    expect(storeAssetFiles).toContain('store-assets/store-icon-128.png')
    expect(defaultAssetPaths().actionIcons.connected['16']).toBe('/icons/icon-green-16.png')
    expect(defaultAssetPaths().manifestIcons['128']).toBe('icons/icon-gray-128.png')
  })

  test('should flow a changed icon path shape through the helpers', () => {
    // Prove call sites go through the helper: a different color/size pair must
    // rewrite every size key, and leadingSlash must flip the prefix.
    expect(extensionIconPath({ color: 'blue', size: 48, leadingSlash: true })).toBe(
      '/icons/icon-blue-48.png',
    )
    expect(extensionIconPaths('red', { leadingSlash: false })['32']).toBe('icons/icon-red-32.png')
    const paths = extensionIconPaths('black')
    expect(Object.values(paths).every((p) => p.includes('icon-black-'))).toBe(true)
    expect(Object.values(paths).every((p) => p.startsWith('/icons/'))).toBe(true)
  })
})
