# Chrome Web Store listing: Bowline Browser Connector

Copy for the Store listing tab. Permission and privacy answers are in
`permissions.md`.

## Name

Bowline Browser Connector

## Summary (132 characters max; matches the manifest description)

Lets the Bowline desktop app work in Chrome tabs you choose: its agents read and act on pages you connect, in a labelled tab group.

## Category

Productivity / Workflow & Planning

## Description

Bowline Browser Connector links Chrome to Bowline, the AI assistant for Mac. With it, you can ask Bowline to do things on the websites you already use, in your own Chrome, where you are already signed in.

This extension needs the Bowline desktop app. Download it at https://bowline.so/download.

What you can ask Bowline to do:
• Fill out a long web form from a document or spreadsheet on your Mac.
• Collect details from a site you are signed in to, such as order history or account settings, and put them in a file.
• Look something up on a website and summarize it in your Bowline chat.

How it works:
1. Install the Bowline app for Mac and keep it running.
2. Open the site you want and click the Bowline icon on that tab. The tab is now connected, and the icon shows its status.
3. Ask Bowline in the app. When a task needs a different site, Bowline opens its own tab.

You stay in control:
• Bowline only works in tabs you connect and tabs it opens for your request.
• Tabs Bowline is using are grouped under a "Bowline Agent" tab group, so you can always see them.
• Click the icon again to disconnect a tab at any time.
• The extension talks only to the Bowline app on your own computer. It has no servers of its own and collects no analytics.

Privacy policy: https://bowline.so/privacy

## Screenshots (1280x800, at least one; use real captures)

Capture these from a real session rather than the generated graphic in
`store-assets/screenshot-1280x800.png`:

1. A connected tab: the Bowline icon showing "connected" and the "Bowline Agent" tab group.
2. The Bowline app chat beside Chrome while Bowline fills a form in that tab.
3. The welcome page that opens after install (its steps and download link).

## Notes for the reviewer (Distribution tab, "Test instructions")

This extension has no standalone UI: it connects Chrome to the Bowline desktop app for macOS, so testing needs the app.

1. On a Mac (Apple silicon), download Bowline from https://bowline.so/download and open it.
2. Sign in with the test account: <REVIEWER_EMAIL> / <REVIEWER_PASSWORD>.
3. In Chrome, open https://example.com and click the Bowline Browser Connector icon. The icon turns to its connected state.
4. In the Bowline app, start a new chat and type: "In my connected Chrome tab, tell me the page's heading, then open wikipedia.org in a new tab."
5. Bowline reads the heading from the connected tab, then opens a new tab inside a "Bowline Agent" tab group.

Without the app running, the icon's tooltip reads "The Bowline app isn't running. Open Bowline (bowline.so/download), then click again." That is expected.
