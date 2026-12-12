# CreativeDesk — browser-only toolkit (starter 0.1.0)

A lightweight, static, privacy-first PWA starter. There is no backend, database, login, file upload endpoint, analytics, advertising, or cloud file storage.

## Included in this starter

- Premium responsive dashboard and category navigation
- Searchable tool directory and local favorites
- Light/dark theme preference stored locally
- PWA manifest and service worker application-shell caching
- Browser-only image resize, image compression and PNG/JPEG/WebP export
- Word and character counter
- Text case converter
- Pixel-to-print-size calculator (DPI)
- Privacy information page
- Planned-tool catalogue and modular tool registry

## Run locally

A service worker requires localhost or HTTPS. From this directory run:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy to Cloudflare Pages

1. Create a GitHub repository and upload the contents of this folder (the files inside `creativedesk`, not the parent folder).
2. In Cloudflare, open Workers & Pages and create a Pages project connected to that repository.
3. Choose **Direct Upload** if you prefer to upload the folder, or Git integration for automatic deployments.
4. For this plain static project, use no build command and set the output directory to `/` (or the repository root if prompted).
5. Deploy. Add a custom domain only if you own one; the generated `*.pages.dev` address is sufficient to start.

No server-side runtime is required. Check the current Cloudflare Pages plan limits and terms before launch.

## Add a tool

1. Add its metadata to `js/catalog.js` with a unique id and category.
2. Implement its browser-side logic in `js/tools/`.
3. Add a renderer in `js/app.js` and route it from `renderTool()`.
4. Add any required local library files under `vendor/` (create the folder) and update `sw.js` `APP_SHELL` or add an explicit asset-precache strategy.
5. Test with DevTools Network set to Offline after the first successful load.

## Privacy and offline notes

- The included image tools use the File API, Image, Canvas and Blob APIs. They do not upload selected files.
- Favorites and theme preference are saved in localStorage only.
- The service worker caches the app shell. It does not back up user files.
- The starter does not yet bundle PDF, OCR, AI, video, or advanced design engines. Those should be added as locally hosted, licence-reviewed dependencies in later phases. Some engines are large and should be loaded on demand, then cached for offline use.
- A first visit requires internet access to fetch the static site. Offline access is available after the service worker has installed and cached the shell.
- Google Fonts in the CSS are optional visual enhancements and are not required for app functionality; for a fully offline and no-third-party-request build, remove the `@import` and use the system font stack.
- Browser storage can be cleared by users or evicted by the browser. Do not describe local storage as a backup.

## Suggested release sequence

### Phase 1 — reliable essentials
Image resize/compress/convert, crop, text tools, QR generation, print layout helpers, PDF merge/split, local download handling.

### Phase 2 — documents and PDF
PDF.js viewer, pdf-lib editing/merge/split, form fill, annotations, page reorder, image-to-PDF, OCR using Tesseract.js. Bundle exact versions locally and test offline.

### Phase 3 — design studio
Canvas-based poster/card editor, templates, text, shapes, layers, export to PNG/JPEG/PDF. Consider Fabric.js only if its features justify its size.

### Phase 4 — media tools
FFmpeg.wasm for selected video/audio jobs. Make this opt-in/on-demand: its core files are large and browser memory limits vary.

### Phase 5 — local AI and polish
Optional local background removal/upscaling models, batch tools, accessibility, performance budgets, browser compatibility and security review.

## Release checklist

- Test Chrome, Edge, Firefox and Safari where supported.
- Test mobile memory limits and large-file error handling.
- Verify that no tool makes network requests containing file content.
- Verify every tool after a clean offline reload.
- Self-host fonts and all production dependencies for offline reliability.
- Review all third-party licences, including fonts, templates, icons and ML models.
- Add a clear support/contact method without collecting unnecessary personal data.
