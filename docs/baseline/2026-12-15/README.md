# Pre-redesign baseline — 2026-12-15

Live site: https://eatcodesleep.org/ (commit `102a237` on `main`).

## PageSpeed Insights (lab data)

Run through pagespeed.web.dev. Lab scores vary by a few points between runs, so re-run 2–3 times before comparing.
No field (CrUX) data: the site has too little traffic.

| Page | Device | Perf | A11y | Best Pr. | SEO | FCP | LCP | TBT | CLS | Speed Index | Report |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 86 | 96 | 100 | 100 | 2.7 s | 3.1 s | 30 ms | 0 | 4.9 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org/oomxuzzmof86rtgwxrpdra?form_factor=mobile) |
| / | desktop | **59** | 96 | 100 | 100 | 0.8 s | 0.8 s | **5,330 ms** | 0 | 5.9 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org/eqs01w64fw4q4xvv6cxmg4?form_factor=desktop) |
| /services/ | mobile | 93 | 93 | 100 | 100 | 2.6 s | 2.6 s | 30 ms | 0 | 2.6 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-services/epenilsww5712ye4miegf1?form_factor=mobile) |
| /services/ | desktop | 98 | 93 | 100 | 100 | 0.7 s | 0.7 s | 10 ms | 0.001 | 1.3 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-services/epenilsww5712ye4miegf1?form_factor=desktop) |
| /work/ | mobile | 84 | 92 | 100 | 100 | 2.7 s | 3.7 s | 70 ms | 0 | 3.3 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-work/vlad7p06c2n202kppp4mwk?form_factor=mobile) |
| /work/ | desktop | 96 | 92 | 100 | 100 | 1.0 s | 1.1 s | 80 ms | 0.001 | 1.2 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-work/vlad7p06c2n202kppp4mwk?form_factor=desktop) |
| /about/ | mobile | 91 | 95 | 100 | 100 | 2.7 s | 2.7 s | 60 ms | 0 | 3.8 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-about/kipf2zchocde21bv9yv60w?form_factor=mobile) |
| /about/ | desktop | 97 | 95 | 100 | 100 | 0.8 s | 0.8 s | 10 ms | 0 | 1.5 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-about/kipf2zchocde21bv9yv60w?form_factor=desktop) |
| /contact/ | mobile | 92 | 96 | 100 | 100 | 2.7 s | 2.7 s | 50 ms | 0 | 3.4 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-contact/nge9rn50fzchotz79sfyhc?form_factor=mobile) |
| /contact/ | desktop | 98 | 96 | 100 | 100 | 0.8 s | 0.8 s | 0 ms | 0.001 | 1.2 s | [link](https://pagespeed.web.dev/analysis/https-eatcodesleep-org-contact/nge9rn50fzchotz79sfyhc?form_factor=desktop) |

### Findings
- **Home desktop: 5.3 s Total Blocking Time** (perf 59). Desktop only, so the cause is the hero WebGL effects: the blob canvas is `md:block`, plus the smoke and dot-text canvases. Flagged: "Forced reflow", "Minimize main-thread work", "Reduce JavaScript execution time".
- Mobile FCP is about 2.7 s on every page. Recurring flags: render-blocking requests, network dependency tree, cache lifetimes.
- Accessibility (92–96): color-contrast failures on most pages.
- `/work/` mobile LCP 3.7 s: "LCP request discovery" (the LCP image is found late).

## Screenshots

`screenshots/{desktop,mobile}/<page>/NN-<section>.png`: one image per top-level section.
Desktop is 1440×900 @1x. Mobile is 390×844 @2x with an iPhone user agent. Captured with headless Chrome after scrolling the whole page so the reveal animations and counters finish.
Pages: home, services, work, about, contact, work/stax-fun (66 images).

## After increment 1 (live, 2026-12-15)

| Page | Device | Perf | A11y | Best Pr. | SEO | FCP | LCP | TBT | CLS | Build |
|---|---|---|---|---|---|---|---|---|---|---|
| / | desktop | 90 | 100 | 96 | 100 | 0.5 s | 0.5 s | 20 ms | 0 | `02ab407` |
| / | desktop | 83 | 100 | 100 | 100 | 0.5 s | 0.5 s | 240 ms | 0.004 | LCP/CLS fix |
| / | mobile | 89 | 100 | 100 | 100 | 2.9 s | 2.9 s | 40 ms | 0.045 | LCP/CLS fix |

The 240 ms desktop TBT came from the dot-headline fly-in, so the latest deploy draws squares while moving and round dots once settled (local 2× CPU: 180 → 0 ms). **Not yet re-measured on PSI.**
Remaining mobile CLS 0.045 (rated "good", under 0.1) is the Archivo web font swapping in under the hero.
