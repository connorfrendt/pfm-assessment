# ClearLane Auto: Power Fox Media Frontend Take-Home

## Setup and run instructions

```bash
npm install
npm run dev
# http://localhost:3000
# or a production check:
npm run build && npm run start
```

Node version used: **20.19.0**


| Page | Route |
| --- | --- |
| Homepage (Task 2) | `/` |
| Campaign landing page (Task 1) | `/landing` |
| Blog article (Task 3) | `/blog/what-affects-your-car-insurance-rate` |

Test URL with all three campaign params:
`/landing?utm_source=google&utm_campaign=fall&click_id=abc123`

Screenshots are in `screenshots/` (mobile for all three pages, desktop for the homepage and landing page).

## Task 1: conversion hypothesis

Primary metric: successful comparison starts divided by campaign landing-page visits.

I looked at the reference page (allianceautocoverage.com/age-1) on Nov 30, 2026 and here are the pieces of friction that I found.

**Three changes**

1. **Change the age freely, with the previous choice kept.**
   - Friction: on the reference page, I couldn't find a way to change my age after selecting it and continuing. That's frustrating after a mis-tap, or when someone is shopping for another driver.
   - What I built: a "Change age" button on the ZIP step that keeps the earlier selection highlighted.
   - Expected effect: Fewer visitors abandon after a wrong selection, which should raise the share who reach a successful comparison start.
2. **A clear way back to the rest of the site.**
   - Friction: I didn't find a way back to the age page once I'd moved to the reference site's home page.
   - What I built: the wordmark in the landing page header links back to the homepage, and every internal link carries the campaign params.
   - Expected effect: Visitors who aren't ready can explore and return, and a visitor who is ready always has the next step in view. This should reduce exits at the first step.
3. **Explain why we ask for age and ZIP.**
   - Friction: I didn't see an explanation next to the age or ZIP question on the reference page. A wary visitor may not know why the information is needed.
   - What I built: a short note under the headline explaining that rates vary by age and location, plus an FAQ answer about why we ask.
   - Expected effect: More trust at the ZIP step, so fewer visitors abandon there.

**How I would test it:** an A/B test of the reference-style page against this variation. Randomly split the same ad traffic 50/50 by visit, hold the ad and traffic source constant, and run until the sample is large enough to trust. I wouldn't stop early on a promising result.

**Downstream quality metric:** the share of comparison starts that go on to the next step after submitting (in a real product, viewing options or continuing to an insurer). A variation could raise starts simply by making step one easier, but if the extra starts are casual or accidental, they'd show up as a lower continuation rate. Tracking both tells us whether we're attracting more interested visitors, not just more clicks.

This is a proposal, not evidence of a lift. Nothing here has been tested with real traffic.

## Task 2: reference ideas and page roles

**Two ideas adapted**

1. **Lemonade: the centered hero.** One headline, one short line, one CTA, and open space, with an illustration in the quiet area. It suits drivers aged 35-65 who find insurance shopping confusing: one clear thing to read and one clear thing to click. I didn't copy their illustration style, colors, serif type, or press-logo strip.
2. **Corgi: highlighting one phrase in the headline.** On Corgi's homepage, a single phrase in the headline is set apart in a contrasting color. I highlighted "clearer" in teal. A wary shopper scans quickly, and the highlighted word signals what ClearLane is about before they read the rest. I didn't copy their italic type, orange color, or mascot.

**How the homepage and landing page differ**

- **Homepage:** For visitors who don't know ClearLane yet, it explains the service, shows how it works, lets them explore coverage types, and answers common questions.
- **Landing page:** For visitors arriving from the ad "Compare auto insurance options for your age." They've already decided to look, so the page is focused on one action: choose an age range, enter a ZIP, and start. Explanations support the form instead of competing with it.

## Verification notes

- Checked all three pages at about 375px and 1440px for horizontal scrolling, image sizing, and layout.
- Keyboard: Tabbed through every page. Focus rings are visible. The mobile menu opens and closes with the keyboard, including Escape. The FAQ and coverage explorer work by keyboard.
- Attribution: with `utm_source`, `utm_campaign`, and `click_id` in the URL, every CTA and nav link on all three pages carries them, and they appear in the mock submission payload and in the events.
- Events: `age_selected` fires on selection. `comparison_started` fires only after a successful mock submit, not for validation failures or request errors.
- Forms: ZIP keeps leading zeros (`02134`), shows clear errors, and a double click or repeated Enter during the request sends one submission.
- Article: About 577 words, seven headed sections, a linked table of contents, and unique title and description.
- `npm run build` and `npm run lint` pass.

## How to trigger the mock error

Enter ZIP code `00000`. The first submit fails with a recoverable error and keeps your answers. Click "Try again" and it succeeds. The next `00000` fails once again.

Events and the mock submission payload print to the browser console (open DevTools).

## AI usage and verification

I paired with Claude (claude.ai) throughout. I typed the code myself, asked questions, and changed things I disagreed with. Claude explained concepts (URL params, state handling, the double-click guard), proposed code and reviewed what I wrote, helped debug (Tailwind theme setup, folder layout), and drafted the article, FAQ, and coverage copy, which I reviewed and edited.

How I verified: I ran the param helper against test URLs, checked link addresses on hover, watched the console for event timing, hammered the submit button to test the guard, ran build and lint, did manual checks at 375px and 1440px, checked the keyboard flow, and counted the article's words. I also opened the reference sites myself and wrote only what I saw.

## Time spent

- Task 1: 2.5 hours
- Task 2: 2.5 hours
- Task 3: 1 hour
- Verification and README: 15 minutes
- **Total: 6 hours, 15 minutes**

This is about 15 minutes over the 6-hour limit. The extra time went to the README and final checks.

## Known limitations and next steps

**Limitations**

- Campaign params live only in the URL, so someone who types a bare address loses them.
- Age ranges cover 35-65 only (matching the stated audience). Visitors outside that range have no option.
- The submission and analytics are mocks: events print to the console, and nothing is stored.
- The mobile menu doesn't trap focus or return focus to its button when closed.
- No automated tests; verification was manual.
- Only one article exists; the other cards are labeled previews.

**Next steps**

- Persist the params in `sessionStorage` on first landing.
- Add a fallback for ages outside 35-65.
- Unit tests for the param helper and form states.
- Real analytics events and an A/B test harness.
- A full-bleed hero illustration, and privacy and terms pages.
- For mobile (and possibly desktop), put in a button that lets users scroll all the way back up to the top in one click, rather than needing to scroll up manually.
- Smooth open and close transitions on the accordion.
- On mobile, I'd rather the dropdown menu overlay the content instead of pushing it down, or open as its own full screen sliding in from the side or top.

## Design decisions

- Warm white, navy, and teal as suggested, with the palette in the Tailwind theme.
- Shared CSS classes for buttons, since CTAs are links and buttons need the same look. Components only where there's logic or structure to share: `AttributedLink`, `SiteHeader`, `SiteFooter`, `FaqList`, `StepList`, `ArticleCard`, `CoverageExplorer`.
- Params travel through one allow-listed helper (`utm_source`, `utm_campaign`, `click_id`) and one shared link component.
- Events go through one `track()` function and never include the ZIP.