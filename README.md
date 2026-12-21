# Bill tracker

A phone-only bill tracker and monthly saver. Open it in Safari on your iPhone and tap Share → Add to Home Screen.

- Your bills are stored only on your phone (localStorage and IndexedDB). They are never uploaded here or anywhere else.
- Settings → Save backup keeps a copy in iCloud Drive or Files.
- Optional AI chat: uses your own Anthropic API key, saved only on your phone. When you chat, your message and current bill list are sent to Anthropic to answer you.

`anthropic-sdk.js` is the official Anthropic TypeScript SDK (v1.17.0), bundled for the browser.
