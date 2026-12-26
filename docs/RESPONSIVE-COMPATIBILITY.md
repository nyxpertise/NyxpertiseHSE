# Responsive and browser compatibility

The site targets modern browsers. The installed Next.js documentation lists
Chrome/Edge 111+, Firefox 111+ and Safari 16.4+ as its framework baseline. The
checks below use the browser versions bundled with Playwright, rather than
claiming validation of every historical version or physical device.

## Layout and interaction coverage

- Widths: 320, 390, 768, 1024, 1440 and 1920 CSS pixels.
- Rendering engines: Chromium, Firefox and WebKit.
- Touch profiles: Pixel 7 and iPhone 13 emulation, including short and landscape
  navigation layouts. These profiles do not replace testing on physical devices.
- Shared page templates, certification links, keyboard menu dismissal, hero form
  validation and completion, and long review dialogs.
- Form submissions are intercepted by the tests; no real request is sent.

Mobile navigation height accounts for both header rows and the dynamic viewport.
Long sector names can wrap on narrow screens. The review dialog close control
remains visible when its content is scrolled. Certification listing cards retain
their links and accessible image names while displaying only a logo and centered
description.

## Reproduce

Install Playwright's Chromium, Firefox and WebKit browsers, then run:

```sh
npm run build
npm run test:compatibility
```

The compatibility configuration uses one worker to limit memory usage and starts
the production server on port 3100. Its reduced-motion setting keeps layout
measurements deterministic. Existing component interaction tests cover animation
behavior separately.
