# ASEP editorial website study

Public concept: https://asep-editorial-study.vercel.app

Runtime: `editorial/index.html`, `style.css`, `refine.css`, `app.js`. Open index.html directly, including offline. No package installation, external fonts, tracking or backend required. External demo links need internet. No service-worker/offline-first claim is made for the hosted page.

## Design and provenance
- Surface: Decide / Learn. Thesis: a useful conversation creates context for a human decision.
- Applied claude-design's surface-first composition, editorial type, self-contained artifact, real browser inspection and anti-slop audit. Applied competitor-informed-product-design's reference transformation and capability boundaries.
- Viewed the supplied video contact sheet. Borrowed long-panel pacing, dramatic type scale, cutout-like foreground layering and cream/ink/burgundy scene changes. No reference photographs, artwork, logos or copy were reused. This is a website, not an email template; no email-client compatibility claim.
- ASEP spelling and demo destinations confirmed from existing ASEP brand config read-only. Existing source SVG explicitly says “provisional textmark”; this design uses a disclosed provisional text wordmark, not a claimed official logo. AI Solve Every Problem supplied in the brief.
- All conversations and working-note content are original synthetic illustrations. Nothing is sent, booked, connected, or followed up automatically. No private customer content, pricing, testimonials, metrics or Wave assets.
- Native scroll drives paper translation, scale and rotation in the dark chapter. Desktop uses a sticky scene; mobile is natural scrolling; reduced motion unpins and removes transforms. No looping motion or fade-only treatment.

## Verification
Run `node verify.cjs` with Playwright installed; optionally set PLAYWRIGHT_MODULE, CHROME_PATH and TEST_URL. Checks 390/1440 layouts, overflow, all three scenarios and their steps/reset, anchor existence, CTA targets, 44px hit targets, reduced motion, no-JS and local offline behavior, console errors and reversible scroll transforms. Evidence is local, excluded from Git and deployment.

Quick render inspected before full matrix. First test caught an undersized mobile Explore target; corrected. Visual review caught a tight mobile paper caption; enlarged paper and adjusted type. First cloud test found missing favicon request; fixed using a data favicon. Final results are in local evidence/tests.json.

Manual slop audit: 0/10 listed tells present; no feature-tile grid, tech gradient, icon toppers, glass or invented metrics. This is a design self-check, not user approval or accessibility certification.

## Isolation
Original repository root files preserved. Only editorial concept and support files added on feat/asep-editorial-preview. New Vercel project asep-editorial-study has its own public alias; Vercel labels its public deployment Production, but it is exclusively this isolated concept. Existing ASEP, Directory and Wave production projects were not linked or changed. Deploy only editorial/, never repository root. No Git auto-deployment connection was configured.
