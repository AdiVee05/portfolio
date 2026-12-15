# Design decisions

The rules this site follows. If you (or an AI) change the site, read this first,
so it doesn't drift back into the default "AI site" look.

## Brief
- **Audience:** recruiters and engineers hiring Summer 2027 interns (cloud, data, automation).
- **Main action:** open the project, then get in touch (email or LinkedIn).
- **Positioning:** Computer Engineering at Texas A&M · cloud, data, and automation · previously at Wendy's and Leonardo DRS.
- **Home page order:** who I am → latest project, shown → internships and school.
- **Never:** invent numbers, tools, or responsibilities. Personal projects are always labeled as personal, with simulated data.
- **Resume on the site** is a web copy with my phone number removed. Update it whenever the real resume changes.

## Type
- Headings: **Fraunces** (serif), set large. My pick: I like the warmth next to the technical body font.
- Everything else: **IBM Plex Sans**. (Not Inter: it is the #1 default font on AI-built sites.)
- The only other font is **Fredoka**, and only for Wednesday's (the project's own brand).
- Company names use their real logo images, or Fraunces. No extra fonts per card.

## Color
- Background cool gray `#eceff1`, ink `#1c2a1f`, one accent green, dark forest `#22502e`.
- The accent only goes on: the primary button, links, the line under my name, the
  current page in the nav, and the "Open to Summer 2027 internships" band. Nowhere else.
- Brand colors (Wendy's red, Leonardo black and red, A&M maroon, etc.) stay inside their own cards.

## Shape
- One small corner radius: 10px for cards, 8px for buttons and inputs, 6px for chips. No pills, no big rounded blobs.
- Cards are off-white (#fcfdfa), not pure white.
- Only the main button on a screen is raised (offset shadow). Other buttons are flat.
- No colored stripe down the side of anything. No "LIVE"/"NEW" badges. No spaced-out ALL CAPS labels.
- No arrows (→ ↗) after button or link text, no middle dots (·) as separators, no pills.
- Nothing lifts or fades on hover: hover changes color only.
- No rows of stats. Say it in a sentence instead.

## Layout
- A card only where something is one *thing*: a job, a club, the project.
- The latest project is the one "fancy" element on the home page (red card, checkered strip,
  and the pipeline drawn as a Wednesday's receipt). Everything around it stays quiet.
- Real pictures over icons: company logos, the receipt diagram, and (soon) a dashboard screenshot.
- Bio, skills, and contact text sit in open space or ruled rows, not boxes.
- The hard offset shadow is saved for: the intro box, the Wednesday's card, and buttons.
- No "available for work" pulsing dot, no all-caps labels above every heading.

## Density
- Tight inside a group, wide between sections (about 80px between sections on desktop).

## Tone
- Short and plain. Bio is 2 short paragraphs. Say what I actually did, with real numbers. No "passionate," "leverage,"
  "supercharge," or "results-driven."

## Motion (in numbers)
- Page change: 150ms opacity fade. Nothing slides in on scroll.
- The line under my name draws in once on load (about 0.9s).
- Hovers: color change only, about 150ms.
- Respect "reduce motion": all of the above turns off.

## Before every launch (from the articles)
- Check phone (390px), tablet, laptop, and a big monitor. Try Safari and Chrome, and a real iPhone.
- Click every link: live demo, GitHub repo, LinkedIn, email, resume.
- Send yourself a test message through the contact form.
- Check the link preview (paste the URL into LinkedIn or iMessage) and the tab icon.
- Save a version (git commit) before and after every change.
