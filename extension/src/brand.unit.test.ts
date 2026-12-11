import { describe, expect, test } from 'vitest'
import { brand, defaultDisplayCopy, extensionProductName, agentTabGroupTitle } from './brand'

describe('brand defaults', () => {
  test('should keep the current Bolt identity as defaults', () => {
    expect(brand).toEqual({
      name: 'Bolt',
      slug: 'bolt',
      domain: 'trybolt.ai',
      url: 'https://trybolt.ai',
    })
    expect(brand).toMatchInlineSnapshot(`
      {
        "domain": "trybolt.ai",
        "name": "Bolt",
        "slug": "bolt",
        "url": "https://trybolt.ai",
      }
    `)
  })

  test('should keep every default display string byte-stable with current values', () => {
    expect(extensionProductName()).toBe('Bolt Browser Connector')
    expect(agentTabGroupTitle()).toBe('Bolt Agent')

    // Locked to today's shipped UI / manifest / welcome copy. A rename flips
    // brand.ts; until then this must stay identical so the build output does not
    // change for users.
    expect(defaultDisplayCopy()).toEqual({
      extensionName: 'Bolt Browser Connector',
      extensionDescription:
        'Lets the Bolt desktop app work in Chrome tabs you choose: Bolt agents read and act on pages you connect, in a labelled tab group.',
      actionDefaultTitle: 'Connect this tab to Bolt',
      agentTabGroupTitle: 'Bolt Agent',
      agentWorkingIndicator: 'Bolt is working',
      welcomeTitle: 'Bolt Browser Connector',
      welcomeLabel: 'Bolt Browser Connector',
      welcomeHeading: 'Use Bolt with the tab you choose.',
      welcomeLead:
        'Open the site you want, then click the extension on that tab. Bolt will ask before taking browser actions that need permission.',
      welcomeOpenApp: 'Open Bolt',
      welcomeDownloadLinkText: 'Download Bolt for Mac',
      welcomeDownloadHref: 'https://trybolt.ai/download',
      welcomeSeeAndUse: 'Go to the page you want Bolt to see and use.',
      welcomeConnectTab:
        'That connects the current tab to Bolt. Click it again to turn that same tab off.',
      tooltipConnected: 'This tab is connected to Bolt - Click to disconnect',
      tooltipRelayUnavailable:
        "The Bolt app isn't running. Open Bolt (trybolt.ai/download), then click again.",
      tooltipConnecting: 'Connecting this tab to Bolt...',
      tooltipIdle: 'Bolt is ready. Click to connect this tab.',
      tooltipExtensionReplaced: 'Another Bolt Browser Connector connected - Click to retry',
      contextMenuCopyElement: 'Copy Bolt Element Reference',
      errorAnotherAlreadyConnected: 'Another Bolt Browser Connector is already connected',
      errorAnotherTookOver: 'Another Bolt Browser Connector took over the connection',
      errorAnotherActivelyInUse: 'Another Bolt Browser Connector is actively in use',
      downloadUrl: 'https://trybolt.ai/download',
      privacyUrl: 'https://trybolt.ai/privacy',
    })
    expect(defaultDisplayCopy()).toMatchInlineSnapshot(`
      {
        "actionDefaultTitle": "Connect this tab to Bolt",
        "agentTabGroupTitle": "Bolt Agent",
        "agentWorkingIndicator": "Bolt is working",
        "contextMenuCopyElement": "Copy Bolt Element Reference",
        "downloadUrl": "https://trybolt.ai/download",
        "errorAnotherActivelyInUse": "Another Bolt Browser Connector is actively in use",
        "errorAnotherAlreadyConnected": "Another Bolt Browser Connector is already connected",
        "errorAnotherTookOver": "Another Bolt Browser Connector took over the connection",
        "extensionDescription": "Lets the Bolt desktop app work in Chrome tabs you choose: Bolt agents read and act on pages you connect, in a labelled tab group.",
        "extensionName": "Bolt Browser Connector",
        "privacyUrl": "https://trybolt.ai/privacy",
        "tooltipConnected": "This tab is connected to Bolt - Click to disconnect",
        "tooltipConnecting": "Connecting this tab to Bolt...",
        "tooltipExtensionReplaced": "Another Bolt Browser Connector connected - Click to retry",
        "tooltipIdle": "Bolt is ready. Click to connect this tab.",
        "tooltipRelayUnavailable": "The Bolt app isn't running. Open Bolt (trybolt.ai/download), then click again.",
        "welcomeConnectTab": "That connects the current tab to Bolt. Click it again to turn that same tab off.",
        "welcomeDownloadHref": "https://trybolt.ai/download",
        "welcomeDownloadLinkText": "Download Bolt for Mac",
        "welcomeHeading": "Use Bolt with the tab you choose.",
        "welcomeLabel": "Bolt Browser Connector",
        "welcomeLead": "Open the site you want, then click the extension on that tab. Bolt will ask before taking browser actions that need permission.",
        "welcomeOpenApp": "Open Bolt",
        "welcomeSeeAndUse": "Go to the page you want Bolt to see and use.",
        "welcomeTitle": "Bolt Browser Connector",
      }
    `)
  })
})
