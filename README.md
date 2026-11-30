## Setup and run instructions
- 
## Task 1: conversion hypothesis (three changes, the friction each fixes, expected effect, how you'd test it, one downstream quality metric)
- 
## Task 2: two ideas adapted from Corgi or Lemonade, and how the homepage and landing page serve different visitors
- 
## Verification Notes
- 
## How to trigger the mock error
- 
## AI usage and verification
- 
## Time spent
- 
## Known Limitations and next steps
- 
## Additional notes and decisions
- 
### Decisions so far
- Three age ranges (35-44, 45-54, 55-65) to match the 35-65 audience (outside ages are a known limitation)
- 00000 fails once, then succeeds on retry
- Events carry the age range and attribution, never the ZIP
- Events log to the console through one `track()` function

### Attribution
- Params travel in the URL through one allow-listed helper and one shared link component
- Limitation: bare addresses lose them, and `sessionStorage` is the next step

### Buttons
- Shared CSS classes instead of a component, because CTAs are links and buttons need the same look.

### AI Usage
- I paired with Claude. I typed the code, questioned and changed things, and verified by running the helper against test URLs and checking link addresses on hover.

### Testing
- For testing, you can use the following URL to show that the app tracks all 3 params (`utm_source`, `utm_campaign`, and `click_id`)
- /landing?utm_source=google&utm_campaign=fall&click_id=abc123