# Redesign plan: trust and conversion

Branch: `redesign` · Baseline: [`docs/baseline/2026-12-15/`](../baseline/2026-12-15/README.md) · Started 2026-12-15

Owners: **You** = content, decisions and client contact. **Claude** = code, copy drafts, checks.

---

## Top 10 issues, ranked by impact

| # | Issue | Evidence | Fix | Owner |
|---|---|---|---|---|
| 1 | **Hero numbers have no proof, and crawlers can't read them** | "98% satisfaction" and "85% long-term" have no source (`src/data/hero.ts:46`). The animated counters expose "0123456789" to text readers. | Keep only numbers you can prove. Put each real value in visually hidden text next to the animation. | You: which numbers are real. Claude: code |
| 2 | **No social proof** | No testimonials, client names or client logos on any page. The tech marquee (AWS, OpenAI…) reads like a client-logo wall. | Testimonials (name, role, company, photo) on home and case studies. A real client-logo strip. Label the tech strip clearly. | You: collect. Claude: build |
| 3 | **Case-study "stats" aren't results** | Stax "AI / Blocks / 100", Qreates "Upload / AI / Upscale". Gradcut, the strongest engineering story, is hidden because it has no case study. | Lead each case study with 1–3 measured outcomes plus a client quote. Write Gradcut up as a case study. | You: numbers and details. Claude: template and copy |
| 4 | **Home on desktop scores 59, with 5.3 s blocking time** | PSI desktop TBT 5,330 ms vs 30 ms on mobile. The hero WebGL canvases (blob, smoke, dot text) cause it. | Defer or lazy-start the canvases, cap pixel ratio and frame rate, and pause them off-screen. Target perf ≥ 90 and TBT < 200 ms. | Claude |
| 5 | **No people** | About is only the process. No founder, team, photos or story. Social links are in the footer, but the structured data lists none (`sameAs: []`). | About page: founder or team with photos, LinkedIn and years of experience, a short origin story and a location. Process moves lower down. | You: bios and photos. Claude: build |
| 6 | **Generic copy, three positionings** | "Engineering solutions that drive growth". The site calls itself an "agency" (`site.ts:30`), a "studio" (hero) and a "company" (About). | Pick one positioning, then rewrite the h1s, section intros and meta descriptions around a specific buyer and result. | Together: Claude drafts, you approve |
| 7 | **Eight different CTA labels** | "Book a call", "Book a discovery call", "Schedule Call", "Start Discussion"… The header opens a new tab; other buttons don't. | One primary label and one secondary everywhere, with the same tab behaviour. Add one line saying what happens on the call. | Claude (you pick the wording) |
| 8 | **Padded work list** | 35 rows, 15 without a link. "Kid Learning App" and similar read as filler. Shopzone links to a Play Store search. | Show 10–12 provable projects, add a "+N more under NDA" line, fix broken links. | You: choose. Claude: edit |
| 9 | **Mobile speed and accessibility** | Mobile FCP about 2.7 s on every page (render-blocking, cache headers). Contrast failures (a11y 92–96). The dotted hero headline is hard to read. | Remove render-blocking, add long cache headers for hashed assets, fix contrast tokens, make the hero headline legible. | Claude |
| 10 | **No signals about engagement or risk** | No timelines, engagement model or FAQ. "Under $5k" undercuts positioning (`contact.ts:97`). Agencies rarely publish prices, so this ranks lower. | Add a "Typical engagement" line (from $X, N weeks). Add an FAQ covering IP, contracts, time zone and communication. Raise the budget floor. | You: decide numbers. Claude: build |

---

## Phases

### Phase 0: Baseline (done)
- [x] PSI scores for 5 pages, mobile and desktop
- [x] 66 section screenshots, desktop and mobile
- [x] Review of reference agencies (thoughtbot, Planetary)
- [x] `redesign` branch

### Phase 1: Content to collect (You, start now; slow because it waits on clients)
- [ ] Send testimonial requests to 3–4 clients (draft in chat). Ask for name, title, logo and headshot permission. *Unblocks #2*
- [ ] Get real outcome numbers for Stax, Qreates, Croptalk and Gradcut (users, time saved, revenue, launch timeline). *Unblocks #3*
- [ ] Get permission to show client logos (which clients?). *#2*
- [ ] Founder/team: names, roles, photos, LinkedIn, one-line bios, origin story, city. *#5*
- [ ] Gradcut: problem, what you built, scale, results. *#3*

### Phase 2: Code fixes that need no new content (Claude, can start now)
- [x] #4 Hero performance. Root cause: with no GPU (PSI's machines, weak or blocklisted GPUs), the smoke and blob WebGL shaders render on the CPU, giving 200+ long tasks and 3–5 s of blocking. Fix: `failIfMajorPerformanceCaveat` on both contexts, so they fall back to the CSS gradient. Local no-GPU test: 3.2–4.6 s → 0 ms. GPU machines unchanged. Live: home desktop 59 → 83–90, TBT 5,330 → 20–240 ms; mobile 86 → 89; a11y 100. Dot fly-in made cheaper afterwards (not yet re-measured on PSI).
- [x] #1 Stat values are real text (visually hidden). The rolling digits moved into CSS `::before`, so page text reads "50+ 98% <24h 85%" instead of "0123456789".
- [x] #9 CSS inlined (`inlineStylesheets: 'always'`, 8 KB gzip), so no render-blocking stylesheet remains.
- [x] #9 Cache: `_headers` is ignored by LiteSpeed. Added scoped `.htaccess` in `_astro/` and `fonts/` (1 year, immutable); deploy now uploads only those two dotfiles.
- [x] #9 Contrast: `--primary-fill: #dc2626` behind white labels (4.8:1, was 3.7:1). The brand red stays for text and accents.
- [x] PSI a11y: Work media link was `aria-hidden` but held a focusable Loom button, so the wrapper link was removed. Services heading order fixed (h1→h2).
- [ ] #9 Hero dotted headline legibility (design call, see Decisions)
- [ ] #8 Fix the Shopzone link (need the real Play Store URL). Hide unlinked rows behind an NDA line (once you've picked the list).
- [x] #5 `sameAs` filled on About (home already had it)
- [x] Contact success message now promises "within 24 hours" (matches the hero)
- [ ] #7 Unify CTA labels and link behaviour (once you've picked the wording)

### Phase 3: New sections (Claude builds; content from Phase 1)
- [ ] Testimonial component, placed on home and on each case study
- [ ] Client-logo strip; label the tech marquee "Built with"
- [ ] Case-study template that leads with outcomes plus a quote, and a Gradcut case study
- [ ] About page rebuilt: people first, then story, then process
- [ ] "Typical engagement" block and FAQ (Services and Contact)

### Phase 4: Copy rewrite (together)
- [x] Positioning: software and AI agency for early-stage founders
- [x] Claude drafts the h1, intros and meta for every page (done on the branch)
- [ ] You review and edit the drafted copy
- [ ] Remove the stats you can't prove

### Phase 5: Verify and ship
- [ ] Re-run PSI and compare with the baseline (target: every page ≥ 90 on mobile and desktop, a11y ≥ 98)
- [ ] Re-take screenshots and compare
- [ ] Preview deploy for your review, then merge

---

## Decisions needed from you (these block work)
1. **Hero stats:** which are real and provable? (50+ projects? 98%? 85%?)
2. ~~**Positioning word:**~~ **Decided 2026-12-15: agency, for early-stage founders.** Copy drafted on the branch (hero, meta, section intros, CTAs) and waiting for your edits.
3. **CTA wording:** for example primary "Book a 30-min call" and secondary "Send project details"?
4. **Minimum budget:** drop "Under $5k"? What's the real floor?
5. **Work list:** which 10–12 projects stay visible?
6. **Hero visuals:** keep the WebGL effects (optimised), or simplify them? Also, is the dotted headline readable enough, or should it be solid text?
7. **Shopzone:** what is the correct store link?

---

## Increment 1 shipped (2026-12-15)
Live on main: founder positioning, unified CTAs, MVP offer block, FAQ, new hero stats, contact form options, Work list cleanup, perf, a11y and caching fixes. Testimonial drafts are in Gmail with recipients blank.

**Waiting on you:** 30-min and evening slots in Google Calendar · send the 4 testimonial drafts · founder name, photo, LinkedIn and bio · client outcome numbers and the Gradcut story · logo permissions.
