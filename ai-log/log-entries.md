# AI Use Log: Entries & Fieldwork

This log documents all interactions with generative AI systems throughout the course, following the required format and the principles set forth in `pages/how-i-use-ai.md`.

---

### Entry 01: Reverse Engineering & Artifact Concept
- **Date:** 2026-09-12
- **Tool Used:** Claude 3.5 Sonnet
- **Task / Prompt:** "I am preparing a reverse-engineering digital humanities project for Week 1. Can you suggest three ways to deconstruct an algorithmic feed or social media interface into its computational and ideological components?"
- **What the AI Suggested:**
  1. Tracking algorithmic recommendation cascades based on engagement metrics.
  2. Diagramming the UI affordances (infinite scroll, pull-to-refresh) and cognitive nudges.
  3. Auditing sponsored content density vs. organic chronological posts.
- **What I Accepted, Changed, or Rejected:**
  - *Accepted:* The breakdown of UI cognitive nudges and recommendation cascading.
  - *Rejected:* A pure focus on engagement metrics, shifting instead to how algorithmic curation flattens temporal context and historical memory.
- **Why:** In digital humanities, we are interested not only in marketing mechanics but in cultural epistemology: how the platform shapes human perception of time and memory.

---

### Entry 02: Minimalist Portfolio Architecture & Dark Mode CSS
- **Date:** 2026-09-29
- **Tool Used:** Antigravity / Gemini
- **Task / Prompt:** "Generate a CSS design system for a minimalist digital humanities portfolio using neutral tones (warm alabaster and deep obsidian) with full WCAG AA contrast compliance and smooth theme switching."
- **What the AI Suggested:**
  - CSS custom properties for light (`#faf9f6`, `#1c1c1a`) and dark (`#121211`, `#edece8`) themes.
  - Smooth transitions on surface properties and semantic typography hierarchy.
  - Data-attribute toggle logic using `[data-theme="dark"]`.
- **What I Accepted, Changed, or Rejected:**
  - *Accepted:* The CSS variables, semantic token naming, and localStorage persistence logic.
  - *Refined:* Adjusted contrast ratios for secondary metadata text to guarantee 5:1 contrast against both dark and light backgrounds. Added clean focus ring outlines for keyboard accessibility.
- **Why:** The portfolio must balance high-end minimalist aesthetics with strict universal accessibility standards.

---

### Entry 03: Make 3 — Comic and Storytelling ("Counting the Words")
- **Date:** 2026-10-02
- **Tool Used:** ChatGPT (dialogue drafts), DALL•E (character images), Canva (layout)
- **Task / Prompt:** "Draft a humorous 6-panel comic dialogue about a student attempting to write for just one hour, accidentally turning on AI 'creative mode', and suddenly writing 4,872 words as ideas swirl around the room."
- **What the AI Suggested:** Provided sequential panel dialogues and exaggerated descriptive scenes of the character overwhelmed by floating text and rapid typing.
- **What I Accepted, Changed, or Rejected:**
  - *Accepted:* The comedic pacing and central punchline ("WORDS WRITTEN: 4,872" / "I'm never turning off creative mode").
  - *Rejected & Corrected:* DALL•E generated multiple visual glitches, deformed hands, and duplicated gibberish text in the backgrounds. I brought the assets into Canva, manually cropped and rearranged the panels, scrubbed duplicate text, and redrew the speech bubbles to ensure narrative clarity.
- **Why:** AI generates probabilistic interpretations of a visual scene rather than human imagination; without manual human curation, the comic would have been visually broken and incoherent.

---

### Entry 04: Make 4 — GIF & Remix Culture ("Outta there!")
- **Date:** 2026-10-06
- **Tool Used:** GIPHY Creator Tools
- **Task / Prompt:** Tested animation timing, rotational swirl filters, and caption typography on an existing meme image.
- **What the AI / Algorithmic Tool Provided:** Automated swirl animation filter and continuous 1-second loop rendering.
- **What I Accepted, Changed, or Rejected:**
  - *Adjusted:* The speed of the swirling rotation, added border styling to suit the frantic tone of "running on 5 energy drinks at 2am", and calibrated loop timing to produce a dizzying continuous effect.
- **Why:** Explores remix culture: taking an existing cultural artifact and recontextualizing it through motion, timing, and framing to create new meaning.

---

### Entry 05: Make 5 — Distant vs. Close Text Analysis (Poe's "A Dream Within a Dream")
- **Date:** 2026-10-12
- **Tool Used:** ChatGPT & Voyant Tools
- **Task / Prompt:** "Provide a literary analysis of this poem ('A Dream Within a Dream' by Edgar Allan Poe), focusing on the word choice and frequency, imagery/visualization, trends, and themes." Follow-up: "Shorten analysis."
- **What the AI Suggested:** Generated multi-page analytical prose explaining Poe's metaphors (golden sand slipping through fingers, surf-tormented shore, themes of grief and impermanence).
- **What I Accepted, Changed, or Rejected:**
  - *Accepted:* The thematic synthesis of impermanence and grief.
  - *Critiqued:* The AI became excessively verbose and repetitive, requiring a follow-up prompt to condense. When compared to Voyant Tools (which identified raw frequencies of *dream*, *weep*, and *god*), ChatGPT provided meaning without verifiable data, whereas Voyant provided data without hermeneutic meaning.
- **Why:** Juxtaposing Voyant and ChatGPT highlights the difference between statistical distant reading and generative close reading, and why human critical judgment must bridge the two.

---

### Entry 06: Make 6 — Cartography of AI Infrastructure
- **Date:** 2026-10-21
- **Tool Used:** Perplexity AI & ChatGPT
- **Task / Prompt:** "Find documented locations and coordinates of hyperscale data centers in Virginia (RD2026 legislative filings) and cobalt mining sites in the Katanga region of the Democratic Republic of the Congo."
- **What the AI Suggested:** Provided primary source citations to Virginia Legislative Information System reports, Amnesty International reports on artisanal cobalt mining, and corporate data residency whitepapers.
- **What I Accepted, Changed, or Rejected:**
  - *Accepted:* Verified citations and geographic regions.
  - *Audited:* Cross-checked every referenced filing against official institutional websites (Amnesty, NPR, Virginia LIS, Microsoft Azure documentation) to eliminate hallucinated coordinates before adding layers to Google My Maps.
- **Why:** Datacenter locations are often deliberately obfuscated for corporate secrecy; AI search engines helped locate obscure public filings, but human cross-verification was essential to verify accuracy.

---

### Entry 07: Make 9 — Games & Play ("the perfect lyrics")
- **Date:** 2026-10-29
- **Tool Used:** ChatGPT (Brainstorming & Twine Logic)
- **Task / Prompt:** "Help brainstorm branching scenarios for a Twine game where a player tries to prompt an AI to write upbeat song lyrics at 120bpm for a music class, showing the friction of prompt engineering and misinterpretations."
- **What the AI Suggested:** Suggested several branching decision trees, prompt correction cycles, and humorous lyric failure states.
- **What I Accepted, Changed, or Rejected:**
  - *Accepted:* The concept of iterative prompt refinement and the frustration of lyric tempo mismatches.
  - *Refactored:* Authored the complete interactive narrative, decision nodes, and variable states myself in Twine (Harlowe), focusing the game on the philosophical question of whether co-created art belongs to human or machine.
- **Why:** Directing an interactive branching game requires human intentionality in player agency and pacing.

---

### Entry 08: Make 10 — Content Moderation Research & Labor
- **Date:** 2026-11-05
- **Tool Used:** Perplexity AI & Canva
- **Task / Prompt:** "Summarize key legal and sociological research from NYU Stern Center for Business and Human Rights and Harvard Journal of Law & Technology regarding third-party content moderation contractors, non-disclosure agreements, and psychological trauma."
- **What the AI Suggested:** Summarized the legal mechanics of contractor isolation, wage disparities, and the psychological impact of exposure to toxic media.
- **What I Accepted, Changed, or Rejected:**
  - *Synthesized:* Used the structural findings to organize a 5-part slide narrative in Canva, writing original research notes and design statements addressing corporate responsibility and the invisible workforce behind platform safety.
- **Why:** The AI assisted in quickly indexing academic literature, allowing more time to focus on visual storytelling and ethical critique in Canva.

---

### Entry 09: Make 11 — Carbon Footprint & Ecological Equivalencies
- **Date:** 2026-11-14
- **Tool Used:** ChatGPT, Perplexity & EPA Calculator
- **Task / Prompt:** "Convert 522 metric tons of CO2 (estimated GPT-3 training footprint) into everyday consumer equivalencies: round-trip flights between NYC and London, average U.S. household annual emissions, and urban tree sequestration over 10 years based on EPA metrics."
- **What the AI Suggested:**
  - ~560 NYC-London flights
  - ~11.5 years of average U.S. household emissions (at ~48 Mt/year from Univ. of Michigan 2025 Factsheet)
  - ~9,200 urban trees grown for 10 years (at ~0.060 Mt per tree)
  - Global AI projected footprint of up to 102.6 Mt CO2/year (~Colombia or Nigeria national emissions)
- **What I Accepted, Changed, or Rejected:**
  - *Audited:* Verified mathematical calculations against the official EPA Greenhouse Gas Equivalencies Calculator and University of Michigan CSS09-05 factsheet.
  - *Reflected:* Connected these macro statistics to my personal AI usage (5–6 queries/week = microwave for 20 seconds), drafting concrete personal and systemic sustainability commitments.
- **Why:** Numbers like "522 tons" are abstract without human-scale comparisons; verifying the mathematics ensured that the infographic communicated scale with scientific integrity.
