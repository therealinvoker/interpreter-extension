/**
 * Single source of truth for the extension's display brand.
 * Flip these defaults (or override later via env/build) when renaming;
 * do not put extension IDs, messaging protocols, or API wire names here.
 */
export const brand = {
  name: 'Bowline',
  slug: 'bowline',
  domain: 'bowline.so',
  url: 'https://bowline.so',
} as const

/** The previous display name; agent tab groups titled with it are still adopted. */
export const legacyBrandName = 'Bolt'

export type Brand = typeof brand

/** User-visible product name for the Chrome extension listing and UI. */
export function extensionProductName(b: Brand = brand): string {
  return `${b.name} Browser Connector`
}

/** Labelled tab group title shown while an agent works in Chrome. */
export function agentTabGroupTitle(b: { name: string } = brand): string {
  return `${b.name} Agent`
}

export function downloadUrl(b: Brand = brand): string {
  return `${b.url}/download`
}

export function privacyUrl(b: Brand = brand): string {
  return `${b.url}/privacy`
}

/**
 * All default display strings that must stay byte-stable until the rename.
 * The unit test locks these to today's shipped copy.
 */
export function defaultDisplayCopy(b: Brand = brand) {
  const product = extensionProductName(b)
  return {
    extensionName: product,
    extensionDescription: `Lets the ${b.name} desktop app work in Chrome tabs you choose: its agents read and act on pages you connect, in a labelled tab group.`,
    actionDefaultTitle: `Connect this tab to ${b.name}`,
    agentTabGroupTitle: agentTabGroupTitle(b),
    agentWorkingIndicator: `${b.name} is working`,
    welcomeTitle: product,
    welcomeLabel: product,
    welcomeHeading: `Use ${b.name} with the tab you choose.`,
    welcomeLead: `Open the site you want, then click the extension on that tab. ${b.name} will ask before taking browser actions that need permission.`,
    welcomeOpenApp: `Open ${b.name}`,
    welcomeDownloadLinkText: `Download ${b.name} for Mac`,
    welcomeDownloadHref: `${b.url}/download`,
    welcomeSeeAndUse: `Go to the page you want ${b.name} to see and use.`,
    welcomeConnectTab: `That connects the current tab to ${b.name}. Click it again to turn that same tab off.`,
    tooltipConnected: `This tab is connected to ${b.name} - Click to disconnect`,
    tooltipRelayUnavailable: `The ${b.name} app isn't running. Open ${b.name} (${b.domain}/download), then click again.`,
    tooltipConnecting: `Connecting this tab to ${b.name}...`,
    tooltipIdle: `${b.name} is ready. Click to connect this tab.`,
    tooltipExtensionReplaced: `Another ${product} connected - Click to retry`,
    contextMenuCopyElement: `Copy ${b.name} Element Reference`,
    errorAnotherAlreadyConnected: `Another ${product} is already connected`,
    errorAnotherTookOver: `Another ${product} took over the connection`,
    errorAnotherActivelyInUse: `Another ${product} is actively in use`,
    downloadUrl: `${b.url}/download`,
    privacyUrl: privacyUrl(b),
  }
}
