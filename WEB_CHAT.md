# Web widget verification

This branch keeps both localized pages prerendered, and adds a single server function namespace. It replaces plain `output: export`, so the SEO checks need a directory populated with responses from the running app (`/` as `index.html`, `/zh` as `zh.html`, `/robots.txt`, `/sitemap.xml`), then `EXPORT_DIR=... node --test tests/*.test.mjs`. Test the actual Next build, not just a JSX fixture: custom global CSS loaders must not erase module class names.

## Isolated UI checks (no paid calls)

Use Node 22 with the project dependencies and a separate development harness on `NODE_PATH` containing Playwright 1.56.1 and esbuild 0.25.12. Install Chromium via the harness or set `CHROMIUM_PATH` to the test executable. No harness dependencies or tests need deployment.

- `node --test tests/relay.test.mjs` exercises injected transports only.
- `node tests/web-chat-test.cjs` runs a fixture with mocked network responses.
- `TRON_WEB_WIDGET=on npm run build`, then `npm run start -- -H 127.0.0.1 -p 8816`. With the relay disabled confirm that unmocked requests return 503 with no caching. Run `node tests/web-chat-test.cjs http://127.0.0.1:8816` to exercise the integrated widget with intercepted requests, not the real service. Test both viewport sizes before and after consent. Do not use live user data.

## Activation

Keep `TRON_WEB_WIDGET` unset when building a site without the launcher. Enable it only on an approved deployment with the separate web service ready. The runtime relay also needs `TRON_WEB_GATE=on`, an owned HTTPS endpoint (server-only `TRON_WEB_ENDPOINT`, path `/tron-web`, no query/fragment) and `TRON_WEB_GATEWAY_KEY` (random URL-safe relay credential, independent of the model key, server-only). Do not place model credentials or knowledge files in this repository or the hosting environment. The server must receive the platform-authenticated `x-vercel-forwarded-for`, not client-provided forwarding values. Preserve the `/api/tronsales-web/` suffix when stripping the upstream mount prefix. No other forwarded routes or public admin functions are needed.

Before public activation validate real provider replies, the complete gated web path and consent/limits. The canonical domain is the only allowed origin. For rollback restore the SEO-only deployment, disable the relay, and leave the messaging service untouched. Do not treat static, mocked or local checks as real AI confirmation.
