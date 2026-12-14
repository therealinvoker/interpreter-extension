import { describe, expect, test } from 'vitest'
import { brand, defaultDisplayCopy, extensionProductName, agentTabGroupTitle } from './brand'

describe('brand defaults', () => {
  test('should keep the current Bowline identity as defaults', () => {
    expect(brand).toEqual({
      name: 'Bowline',
      slug: 'bowline',
      domain: 'bowline.so',
      url: 'https://bowline.so',
    })
    expect(brand).toMatchInlineSnapshot(`
      {
        "domain": "bowline.so",
        "name": "Bowline",
        "slug": "bowline",
        "url": "https://bowline.so",
      }
    `)
  })

  test('should keep every default display string byte-stable with current values', () => {
    expect(extensionProductName()).toBe('Bowline Browser Connector')
    expect(agentTabGroupTitle()).toBe('Bowline Agent')

    // Locked to today's shipped UI / manifest / welcome copy. A rename flips
    // brand.ts; until then this must stay identical so the build output does not
    // change for users.
    expect(defaultDisplayCopy()).toEqual({
      extensionName: 'Bowline Browser Connector',
      extensionDescription:
        'Lets the Bowline desktop app work in Chrome tabs you choose: its agents read and act on pages you connect, in a labelled tab group.',
      actionDefaultTitle: 'Connect this tab to Bowline',
      agentTabGroupTitle: 'Bowline Agent',
      agentWorkingIndicator: 'Bowline is working',
      welcomeTitle: 'Bowline Browser Connector',
      welcomeLabel: 'Bowline Browser Connector',
      welcomeHeading: 'Use Bowline with the tab you choose.',
      welcomeLead:
        'Open the site you want, then click the extension on that tab. Bowline will ask before taking browser actions that need permission.',
      welcomeOpenApp: 'Open Bowline',
      welcomeDownloadLinkText: 'Download Bowline for Mac',
      welcomeDownloadHref: 'https://bowline.so/download',
      welcomeSeeAndUse: 'Go to the page you want Bowline to see and use.',
      welcomeConnectTab:
        'That connects the current tab to Bowline. Click it again to turn that same tab off.',
      tooltipConnected: 'This tab is connected to Bowline - Click to disconnect',
      tooltipRelayUnavailable:
        "The Bowline app isn't running. Open Bowline (bowline.so/download), then click again.",
      tooltipConnecting: 'Connecting this tab to Bowline...',
      tooltipIdle: 'Bowline is ready. Click to connect this tab.',
      tooltipExtensionReplaced: 'Another Bowline Browser Connector connected - Click to retry',
      contextMenuCopyElement: 'Copy Bowline Element Reference',
      errorAnotherAlreadyConnected: 'Another Bowline Browser Connector is already connected',
      errorAnotherTookOver: 'Another Bowline Browser Connector took over the connection',
      errorAnotherActivelyInUse: 'Another Bowline Browser Connector is actively in use',
      downloadUrl: 'https://bowline.so/download',
      privacyUrl: 'https://bowline.so/privacy',
    })
    expect(defaultDisplayCopy()).toMatchInlineSnapshot(`
      {
        "actionDefaultTitle": "Connect this tab to Bowline",
        "agentTabGroupTitle": "Bowline Agent",
        "agentWorkingIndicator": "Bowline is working",
        "contextMenuCopyElement": "Copy Bowline Element Reference",
        "downloadUrl": "https://bowline.so/download",
        "errorAnotherActivelyInUse": "Another Bowline Browser Connector is actively in use",
        "errorAnotherAlreadyConnected": "Another Bowline Browser Connector is already connected",
        "errorAnotherTookOver": "Another Bowline Browser Connector took over the connection",
        "extensionDescription": "Lets the Bowline desktop app work in Chrome tabs you choose: its agents read and act on pages you connect, in a labelled tab group.",
        "extensionName": "Bowline Browser Connector",
        "privacyUrl": "https://bowline.so/privacy",
        "tooltipConnected": "This tab is connected to Bowline - Click to disconnect",
        "tooltipConnecting": "Connecting this tab to Bowline...",
        "tooltipExtensionReplaced": "Another Bowline Browser Connector connected - Click to retry",
        "tooltipIdle": "Bowline is ready. Click to connect this tab.",
        "tooltipRelayUnavailable": "The Bowline app isn't running. Open Bowline (bowline.so/download), then click again.",
        "welcomeConnectTab": "That connects the current tab to Bowline. Click it again to turn that same tab off.",
        "welcomeDownloadHref": "https://bowline.so/download",
        "welcomeDownloadLinkText": "Download Bowline for Mac",
        "welcomeHeading": "Use Bowline with the tab you choose.",
        "welcomeLabel": "Bowline Browser Connector",
        "welcomeLead": "Open the site you want, then click the extension on that tab. Bowline will ask before taking browser actions that need permission.",
        "welcomeOpenApp": "Open Bowline",
        "welcomeSeeAndUse": "Go to the page you want Bowline to see and use.",
        "welcomeTitle": "Bowline Browser Connector",
      }
    `)
  })

  test('manifest name and description fit the Chrome Web Store limits', () => {
    const copy = defaultDisplayCopy()
    expect(copy.extensionName.length).toBeLessThanOrEqual(75)
    expect(copy.extensionDescription.length).toBeLessThanOrEqual(132)
  })
})
