## Setup and run instructions
- 
## Task 1: conversion hypothesis (three changes, the friction each fixes, expected effect, how you'd test it, one downstream quality metric)
- Three Changes:
    - Can change age freely, with previous choice kept
        - Friction: Currently (on AAC) there is no way to change your age once you select and submit it, which can be frustrating if someone else wants to do it for themselves
        - Expect Effect: Better UX because you aren't forced into one age group and not able to change it.
    - Able to easily navigate to any page you want/need to
        - Friction: Currently it seems impossible to go back to https://allianceautocoverage.com/age-1 once you navigate away from it and to the home page
        - Expected Effect: Less frustration and better UX because if there was a page you wanted to go back to, you can, regardless of which step you might be on.
    - Explanation of why we are asking for personal information
        - Friction: Customers don't have any explanation of why this website needs to have personal information, which can create distrust
        - Expected Effect: More trust between company and client, because they know exactly why they are providing potentially sensitive information

- How I would test it: an A/B test of the original page against mine.  I would split the ad traffic 50/50 at random, run it long enough to get a good and reliable sample size

## Task 2: two ideas adapted from Corgi or Lemonade, and how the homepage and landing page serve different visitors
- I adapted the big hero from Lemonade and Corgi, with minimal noise, a clear header, and a CTA. Nothing else is competing for attention
- I saw on Corgi that there was a single phrase in the headline that was set apart in contrasting color.  Someone is who wary about buying insurance scans things quickly, and the highlighted word tells them what ClearLane is about before they read anything else.
- How the home page and landing page differ:
    - Home page is for more general information and questions
    - Landing page is when someone clicks on an ad or wants to start comparing different insurance policies
## Verification Notes
- 
## How to trigger the mock error
- Enter the ZIP code `00000` - this will error out the first time, and then if you try that ZIP code again, it will succeed.
- You can use this test URL
    - `/landing?utm_source=google&utm_campaign=fall&click_id=abc123`
## AI usage and verification
- 
## Time spent
- Task 1: 2.5 hours
- Task 2: 2.5 hours
- Task 3: 
## Known Limitations and next steps
- 
## Additional notes and decisions

### Decisions so far
- Three age ranges (35-44, 45-54, 55-65) to match the 35-65 audience (outside ages are a known limitation)
- 00000 fails once, then succeeds on retry
- Events carry the age range and attribution, never the ZIP
- Events log to the console through one `track()` function
- 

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

### TIME
4.5 hours into Task 2