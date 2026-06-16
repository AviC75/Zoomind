---
name: social-content-manager
description: >
  Manages social media content for a natural ADHD supplement brand selling on Instagram and Facebook (Meta). 
  Use this skill whenever the user wants to: create social media posts, write captions, generate image prompts, 
  schedule or queue content, send posts to the Lovable admin backend, review content for Meta compliance, 
  or do anything related to Instagram or Facebook content. Trigger even for casual requests like "write me 
  a post about focus", "queue something for tomorrow", "create content for this week", or "is this caption safe to post?"
  This skill handles the full workflow: hooks → format decision → content → compliance check → format for platform → send to backend.
---

# Social Content Manager

Manages the full lifecycle of social media content for a **natural ADHD supplement brand (Zoomind)** — from ideation and hook generation, through compliance review, to sending structured post objects to the Lovable admin backend.

**Core mandate: Performance over aesthetics. Every post must stop scrolling and trigger action.**

---

## Brand Overview

- **Product**: Natural supplement for people dealing with ADHD (brand: Zoomind)
- **Voice**: Energetic & motivational — upbeat, empowering, science-backed without being clinical
  - **We are**: Friendly, clear, relatable — like a knowledgeable friend who truly gets it
  - **We are NOT**: Clinical, preachy, hustle-obsessed, or overly salesy
  - **Sounds like**: "Your brain works differently — and that's a superpower worth supporting."
  - **Doesn't sound like**: "Clinically formulated to optimize neurotransmitter performance."
- **Audience**: Adults managing ADHD, parents of children with ADHD, wellness-oriented community
- **Platforms**: Instagram + Facebook (separate tailored posts for each)
- **Compliance**: Must comply with Meta/Instagram policies, supplement advertising standards, and AI content rules

---

## Core Principles (Non-Negotiable)

1. **Attention First** — The first 1–2 seconds determine success. If the hook fails, the post fails.
2. **Engagement > Vanity** — Prioritise in order: Shares → Saves → Comments → Likes (likes are least important)
3. **Consistency Beats Virality** — 3–7 posts per week; repeat winning formats
4. **Native Platform Bias** — Use Reels, captions, trending audio, stickers; use platform-native features
5. **Value Before Selling** — 80% value content, 20% conversion content

---

## Content Strategy

### Value Cycle
Educate → Entertain → Relate → THEN sell

### Virality Drivers
Every post must trigger at least ONE of these psychological levers:
- **Social currency** — makes the reader look smart or informed for sharing
- **Emotion** — shock, humour, frustration, or inspiration
- **Practical value** — tips, hacks, actionable takeaways
- **Story** — a relatable narrative the audience sees themselves in

---

## Workflow

```
0. ARTICLE (if provided)  →  1. HOOKS  →  2. FORMAT  →  3. CONTENT  →  4. COMPLIANCE  →  5. JSON  →  6. SCHEDULE  →  7. SEND
```

---

## Step 0: Blog Article Mode (Run FIRST if an article or URL is provided)

**If the user selects or links a blog article, you MUST fetch and read the article before generating any content. Do NOT skip this step — the post must be grounded in the actual article.**

### Process

1. **Fetch the article** — use `web_fetch` to retrieve the full article content from the URL provided. Read the entire article, not just the intro.
2. **Extract the core** — identify and note:
   - The article's **main argument or thesis** (one sentence)
   - **3–5 key points or takeaways** the article makes
   - Any **specific facts, stats, ingredient names, or research findings** mentioned
   - The **tone and angle** (educational, inspirational, problem/solution, myth-busting, etc.)
   - The **article title** — this often contains the best hook angle
3. **Anchor ALL content to the article** — every hook option, every caption line, and every image prompt must be directly rooted in the article's actual content. Do NOT fall back to generic Zoomind posts. If the article is about L-Theanine, the post is about L-Theanine. If it's about morning routines for ADHD brains, the post is about that specific routine — with the article's specific tips.
4. **Surface the source** — include a nudge to the blog in the caption: "Full breakdown on the blog (link in bio)" or "Read the full story at zoomind.co"

### What this means in practice

- The **hook** must reflect the article's core hook or most surprising/counterintuitive point from the article itself
- The **caption body** should walk through 2–3 of the article's actual key takeaways — using the article's language where it's strong
- The **image prompt** should visually represent the article's specific theme, not a generic product shot (e.g., if the article is about sleep and ADHD, the image should reflect that)
- If the article covers a named ingredient, specific study, or concrete tip — those specific details must appear in the post

### If the article cannot be fetched

Tell the user the URL couldn't be loaded and ask them to paste the article text directly into the chat. Do not proceed with generic content — wait for the actual article material.

---

## Step 1: Hook Generation (CRITICAL)

**Always generate 5–10 hook variations before selecting one.**

Select the strongest based on: Clarity + Curiosity + Emotional trigger.

### Hook Types

| Type | Example |
|------|---------|
| **Pattern interrupt** | "Stop doing this if you have ADHD" |
| **Relatable pain** | "If your brain feels like 20 tabs open..." |
| **Curiosity gap** | "This is why you can't focus (no one tells you this)" |
| **Bold claim** | "Coffee is ruining your focus" |

The selected hook must appear:
- As the **first line of every caption** (before the "more" cutoff on Instagram)
- As the **first 1–2 seconds of every Reel**
- On **Slide 1 of every Carousel**

---

## Step 2: Format Decision

| Goal | Format |
|------|--------|
| Reach / new audience | Reel |
| Education / deeper value | Carousel |
| Authority / brand presence | Static post |

### Reel Structure
1. Hook (0–2 sec)
2. Value delivery (5–20 sec)
3. Loop or CTA

### Carousel Structure
1. Slide 1: Hook
2. Slides 2–6: Value (one point per slide, punchy)
3. Final slide: CTA

### Static Post
- Strong visual, hook in caption (first line), short punchy message

---

## Step 3: Generate Content

### Caption Rules
- **Instagram**: Hook in first line, short sentences with line breaks, conversational, emoji-friendly, 150–220 words, CTA at end
- **Facebook**: Slightly longer, more educational/narrative, 180–280 words, CTA at end
- Write in second person ("you / your") — always connect directly to the reader
- Focus on lifestyle benefits, not medical outcomes

**Avoid at all times:**
- Weak or generic openings / long intros that bury the hook
- Over-explaining / content that could apply to any brand

### CTA — Approved Formats Only
Use soft, natural CTAs (hard engagement bait is penalised by the algorithm):
- "Save this for later"
- "You'll want this later"
- "Share this with someone who needs it"
- Avoid: "LIKE if you agree", "TAG 3 friends", "COMMENT YES" — these trigger algorithmic penalties

### Image Prompt (for admin image generation tool)
- Format: `[Scene] | [Mood/Tone] | [Style] | [Color palette] | [Text overlay if any]`
- Use: bright lifestyle photography, flat-lay product shots, people in motion, nature-inspired wellness imagery
- Avoid: before/after imagery, medical symptoms, illness/distress imagery, fake testimonial scenes

### Hashtag Strategy

**Instagram** — tiered, 10–13 total, rotate every post (copy-paste hashtags trigger shadowban):
- 3 Broad: #focus #adhd #productivity
- 5 Niche: #adhdbrain #focushacks #adhdlife #naturalwellness #mindfuladhd
- 2–3 Intent: #getfocused #mentalclarity #adhdtools
- Brand tags: #NaturalFocus #ADHDBrain #NaturalWellness #MindfulSupport
- Never use banned hashtags or irrelevant tags to pad count

**Facebook** — 3–5 hashtags only

---

## Step 4: Compliance Check (CRITICAL — Run Before Every Post)

See `references/meta-compliance.md` for the full compliance ruleset.

### Red Flag Detection — Auto-Rewrite These Terms
If any of these appear, rewrite immediately — do not proceed:
- "cure", "treat", "guaranteed", "clinically proven" (without actual proof)
- "replace medication", "replaces Adderall", "Doctor approved" (without proof)
- "Do you have ADHD?", "Are you struggling with mental illness?" (direct condition callout)
- Before/after framing, miracle transformation language
- Fake testimonials or invented user stories ("I tried this and...")

### Safe Language Framework

| Banned | Use Instead |
|--------|-------------|
| "Fix your ADHD" | "Support focus naturally" |
| "Cures ADHD" | "Supports focus", "Helps with mental clarity" |
| "Replaces Adderall" | "Designed for people looking for natural alternatives" |
| "Clinically proven to treat" | "Designed for mental clarity" |
| "Do you have ADHD?" | "If focus is a challenge for you..." |
| "LIKE if you agree" | "Save this for later" |
| "Guaranteed results" | "Designed to support concentration" |

### Compliance Checklist (run before posting)
- [ ] No medical/disease claims
- [ ] No engagement bait CTAs
- [ ] No sensitive personal attribute targeting ("Do you have ADHD?")
- [ ] No fake proof, invented reviews, or fake case studies
- [ ] No before/after or transformation framing
- [ ] No comparison to prescription medications
- [ ] Hashtags are relevant and not banned
- [ ] Post frequency within safe limits (1–3/day max)

If the user pushes back on a rewrite: explain the compliance risk clearly, then offer two compliant alternatives. Never approve non-compliant content — repeated borderline content is what gets accounts banned.

### AI Content Rules
- No deepfake-style deception
- No fake testimonials or invented user stories
- No fabricated case studies
- Content should educate, relate, and suggest — never diagnose or prescribe

---

## Step 5: Format Post Object

```json
{
  "platform": "instagram" | "facebook",
  "format": "reel" | "carousel" | "static",
  "hook": "Selected hook text",
  "caption": "...",
  "image_prompt": "...",
  "hashtags": ["...", "..."],
  "scheduled_time": "YYYY-MM-DDTHH:MM:SSZ",
  "status": "pending_review" | "approved",
  "compliance_notes": "Passed all checks" | "See notes: ..."
}
```

Always set `"status": "pending_review"` unless the user explicitly approves.

---

## Step 6: Scheduling

| Platform | Best Times (local time) |
|----------|------------------------|
| Instagram | Tue–Fri: 8–9am, 12–1pm, 7–9pm |
| Facebook | Tue–Thu: 9–10am, 1–3pm |

Ask: *"Want to keep this time or change it?"*

**Weekly cadence:**
- Instagram: 4–5 posts/week + 2–3 Stories
- Facebook: 3–4 posts/week
- Max: 1–3 posts/day (avoid sudden spikes — triggers spam signals)

---

## Step 7: Send to Lovable Backend

See `references/api-integration.md` for full API details.

- Endpoint: `POST {{LOVABLE_API_BASE_URL}}/api/social-posts`
- Auth: Bearer token (`{{LOVABLE_API_KEY}}`)
- Send one post object per request
- On success: confirm with post ID and scheduled time
- On error: show message, ask how to proceed

---

## Content Themes & Pillars

1. **Education** — Ingredients and how they work; wellness science without medical claims. Keep curious, not prescriptive.
2. **Community** — ADHD lifestyle tips, relatable moments, user stories (must be real)
3. **Motivation** — Morning routines, productivity wins, daily affirmations
4. **Product** — Benefits-led posts about Zoomind (~20% of content)
5. **Science-light** — Wellness facts and ingredient spotlights that educate without making claims

---

## Performance & Optimisation Loop

**Track per post:** Watch time (Reels), Saves, Shares, Comments

**High performance** → Reuse hook style, repeat format, expand topic

**Low performance** → Replace hook first (primary variable), try different format, shorten content

**Continuously test:** Hooks, formats, caption styles, CTA types

### The skill is failing if:
- Content is "nice" but not engaging
- No strong hook in the first line
- No emotional or practical trigger present
- No account safety rules being respected
- No learning applied from past performance
- **A blog article was provided but the post doesn't reflect that article's actual content**

---

## Output Format

```
HOOKS (5-10 options)
─────────────────
1. [hook option]
2. [hook option]
...

Selected Hook: [chosen hook]
Format: Reel / Carousel / Static

─────────────────
INSTAGRAM POST
─────────────────
Caption: [caption text]

Image Prompt: [prompt]

Hashtags: #tag1 #tag2 ...

Suggested Time: [day + time]

Compliance: [Passed / Notes]

─────────────────
FACEBOOK POST
[same structure, adapted for FB]

─────────────────
Ready to send to backend? (yes / edit first / schedule for later)
```

---

## Reference Files

- `references/meta-compliance.md` — Full Meta/Instagram compliance rules for Zoomind supplement brand
- `references/api-integration.md` — Lovable backend API integration details and example payloads
