# Interview KGB — Landing Page Messaging & Conversion Audit

**Audit Scope:** Full source-code copywriting, positioning, and conversion-rate optimization (CRO) review of `/Users/karpinski94/projects/interview-kgb-landing` for the **Kickstarter Pre-Launch** campaign.  
**Status:** Audit and improvement plan only. No source files, styles, or existing documents were modified.

---

## A. Executive Summary

The Interview KGB landing page has a strong visual identity and a compelling core value proposition for experienced software engineers—turning fragmented pre-interview research into evidence-backed interview intelligence. However, organic additions across recent iterations have introduced severe structural repetition, leaked internal system architecture into customer-facing copy, and diluted Kickstarter pre-launch conversion momentum.

### Top Conversion & Messaging Problems (Ranked by Impact)

1. **[CRITICAL] Four-Way Redundancy Across the Middle of the Page (~7,000px of Repeated Pitch)**
   - The page currently stacks **11 sections** (`app/page.tsx`). Between `#the-problem` and `#the-dossier`, visitors are shown the exact same "scattered tabs → automated investigation → structured dossier" story **three separate times**:
     - `ProblemSection` (`#the-problem`) shows 42 open tabs (`ChaosPanel`).
     - `ManualResearchSection` (`#manual-research`) immediately repeats a second browser-tab chaos stack (`ManualResearchPanel`), explains the investigation pipeline (`AgentNetwork` + `InvestigationSynthesis`), and shows a compact dossier preview (`InvestigationOutput`).
     - `WorkflowSection` (`#how-it-works`) then re-explains the exact same 3-step research process (`Candidate Experiences → Engineering Team Intelligence → Role-Specific Question Ranking`), even sharing the **duplicate section number `02`** with `ManualResearchSection`.
     - `DossierSection` (`#the-dossier`) then shows a second, full-height dossier preview (`DossierPreview`).
   - **CRO impact:** High scroll fatigue before visitors ever reach comparison, credibility proof, or the early-access form.

2. **[CRITICAL] Unnecessary Exposure of Internal Engineering Architecture & Implementation Details**
   - Customer-facing copy and UI heavily expose internal mechanics that do not help sell the product and introduce cognitive friction:
     - Exact agent count (`"Six specialized AI agents"`, `"6 Agents Connected"`, `"6 Agent Streams Synthesized"`).
     - Internal agent codes, names, and wiring (`AGENT 01`–`AGENT 06`: `LinkedIn Intelligence Agent`, `Company Signals Agent`, `Role Intelligence Agent`, `Deep Web & Reddit Agent`, `GitHub & Profile Agent`, `Glassdoor & Market Agent`, `InterviewKGB · Synthesis Hub`).
     - Internal backend run metadata and snake_case taxonomy tags (`run d646fc0f · depth: deep`, `Version 2`, `18 collected`, `web_research · interview_report`, `linkedin_profiles`, `web_research · tech_stack`) inside `DossierHeader`, `DossierPreview`, and `data/dossier.ts`.
     - Exhaustive enumerations of data sources repeated across hero metadata, manual-research paragraphs, 3 source-group bullet lists, 4 tab snippets, 6 agent cards, and 6 batch-status cards.
   - **CRO impact:** Customers buy **clarity and interview readiness**, not an org chart of internal scrapers and enums.

3. **[CRITICAL] Above-the-Fold Friction, Copy Bloat, and Weak Hero Conversion Framing**
   - The hero (`hero-section.tsx`) stacks two dense paragraphs (72 words total), a third tagline, and 3 proof bullets above the fold, pushing the visual centerpiece down.
   - The `<h1>` (`"Know questions before you walk into the interview."`) is missing the definite article (`"the"`), creating slight grammatical friction on the first line a visitor reads.
   - The primary CTA (`"Get Founder's Early Access"`) has **no risk-reversal or Kickstarter context** directly underneath it—cold visitors do not immediately know whether clicking asks for payment, account creation, or just an email for early-bird launch notification.
   - `PromoVideoPlaceholder` displays `"Promotional Video Coming Soon"` prominently in the hero's focal point, signaling an unfinished project before value is established.

4. **[HIGH] Unsubstantiated / Skepticism-Triggering Claims (`94% MATCH`, `"hundreds of comments"`)**
   - Displaying precise numeric scores (`94% MATCH`, `91% MATCH`, `88% MATCH` in `data/dossier.ts`) invites immediate skepticism from senior software engineers—the exact target audience most likely to challenge arbitrary percentages—even with a footer disclaimer.
   - Phrases like `"dig through hundreds of Glassdoor and Reddit comments"` (`manual-research-section.tsx`) and `"most likely to appear in your interview"` (`manual-research-section.tsx`) over-index on volume and prediction certainty that will not hold uniformly across smaller or less-documented companies.

5. **[HIGH] Under-Leveraged Kickstarter Pre-Launch Conversion Hooks & Form Friction**
   - The word `"Kickstarter"` does not appear until Section 10 (`EarlyAccessSection`, ~10,000px down the page). Visitors have no clear reason to subscribe *now* rather than bouncing.
   - `EarlyAccessForm` (`early-access-form.tsx:94`) uses `placeholder="you@company.com"`. Software engineers researching a job switch will **not** enter their current employer's email address into a tool named "Interview KGB."
   - `TestimonialsSection` displays three large empty `"VIDEO TESTIMONIAL · MEDIA SLOT READY"` video frames above text quotes; until real videos exist, three blank players weaken pre-launch trust rather than reinforcing it.

6. **[MEDIUM] Broken Visual Transition Around the Sun Tzu Quote & Navigation Mismatch**
   - Placing `SunTzuQuoteSection` between `ProblemSection` and `ManualResearchSection` currently transitions from **Problem (Chaos)** → **Quote** → **More Chaos (`ManualResearchPanel`)**, breaking the thematic pivot.
   - `data/navigation.ts` links to `#how-it-works`, skipping the 3,346px `#manual-research` section above it.
   - `DossierPreview` defaults to `"all"` (`Full Briefing`), rendering 5 module cards + 3 question cards + 6 source cards simultaneously (~2,640px desktop / ~6,100px mobile), overwhelming the viewer instead of spotlighting the ranked questions first.

---

## B. Recommended Landing Page Structure

Streamline the page from **11 overlapping sections** to **9 focused, non-overlapping sections** where every section owns one clear job in the Kickstarter pre-launch conversion journey:

| Order | Section & Anchor | Conversion Stage | Distinct Purpose | What Visitors Understand After Reading |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Hero** (`#hero`) | Hook & Value Proposition | Immediate clarity on what Interview KGB is, who it is for, why it matters, and a low-friction early-access CTA. | *"This AI-powered interview intelligence tool investigates my target company and ranks the questions and topics that actually matter. Joining early access is free and gets me Kickstarter early-bird notice."* |
| **02** | **The Problem** (`#the-problem`) | 1. Understand the Problem & 2. Why Current Prep Fails | Agitate the fragmentation of manual interview prep (conflicting advice, outdated reviews, generic checklists, and the 20-hour research tax). | *"My technical skills aren't the bottleneck—I'm preparing blind because manually researching a company, its team, and past interviews takes hours I don't have."* |
| **03** | **Strategic Pivot — Sun Tzu Quote** (`#strategic-principle`) | Thematic Bridge (Problem → Solution) | Clean, cinematic breath between chaos and intelligence. | *"Knowing the company and yourself changes the outcome before the interview starts."* |
| **04** | **How Interview KGB Works** (`#how-it-works`) *(Merged `ManualResearchSection` + `WorkflowSection`)* | 3. How Interview KGB Solves It | Contrast the manual research burden against automated investigation using specialized AI agents and machine-learning analysis—without exposing internal agent counts, names, or orchestration. | *"Instead of spending evenings digging through scattered sites and connecting dots myself, Interview KGB's specialized AI agents and ML analysis turn company, team, role, and candidate signals into ranked interview priorities."* |
| **05** | **The Intelligence Dossier** (`#the-dossier`) | 4. See the Deliverable | Tangible, clean product demonstration showing the actual intelligence briefing: ranked interview questions, evidence strength, company/team insights, and source links. | *"This is what I actually receive: a structured, evidence-backed briefing that separates documented facts from inferences and shows me what to study first."* |
| **06** | **Generic AI vs. Interview KGB** (`#the-difference`) | Handle #1 Objection ("Why not just use ChatGPT?") | Sharp, credible contrast between generic LLM prompting and company-specific, evidence-backed investigation. | *"ChatGPT guesses generic questions; Interview KGB investigates the specific company and backs its priorities with real evidence."* |
| **07** | **The Experience Behind the Method** (`#testimonials`) | 5. Build Pre-Launch Trust | Establish founder/domain credibility through Rockstar Programmer mentoring testimonials (with crystal-clear disclosure) and why this methodology exists. | *"The people building this have years of real-world experience coaching software engineers through technical interviews—and they are transparent about what these testimonials represent."* |
| **08** | **Who It's For** (`#who-it-s-for`) | Self-Qualification | Editorial filter confirming Interview KGB is built for experienced engineers targeting competitive roles, not beginners. | *"This isn't a beginner coding course; it's built for experienced engineers like me."* |
| **09** | **Founder's Early Access + FAQ** (`#early-access`, `#faq`) | 6. Convert & Remove Remaining Friction | High-clarity Kickstarter pre-launch signup box explaining exact early-access benefits (no payment required), followed by concise, honest FAQs. | *"Joining is free, low-risk, and gives me launch notification, Founder's Early-Bird access, and priority beta invites—and every scope/accuracy question is answered honestly."* |

> **Why this order works better:**
> - **Sun Tzu** now truly pivots from **Problem** directly into **Solution** (never back into chaos).
> - Merging `ManualResearchSection` and `WorkflowSection` eliminates ~3,000px of duplication and fixes the broken `#how-it-works` navigation jump and duplicate `02` numbering.
> - **Dossier Preview** becomes the single, authoritative product showcase (no duplicate mini-dossier above it).
> - **Comparison** lands immediately *after* visitors see the Dossier, making the difference vs. ChatGPT concretely obvious.

---

## C. Exact Changes Required

### C1. Critical Priority Changes

---

#### Change 1 — Consolidate `ManualResearchSection` and `WorkflowSection` & Remove Exposed Agent Architecture
- **Priority:** Critical
- **Location:**
  - `app/page.tsx` (`Home`, lines 37–38)
  - `components/sections/manual-research-section.tsx` (`ManualResearchSection`, entire file)
  - `components/sections/workflow-section.tsx` (`WorkflowSection`, entire file)
  - `components/investigation/agent-network.tsx` (`AgentNetwork`)
  - `components/investigation/research-agent-node.tsx` (`ResearchAgentNode`)
  - `components/investigation/investigation-synthesis.tsx` (`InvestigationSynthesis`)
  - `components/investigation/manual-research-panel.tsx` (`ManualResearchPanel`)
  - `components/investigation/investigation-output.tsx` (`InvestigationOutput`)
  - `data/manual-research.ts` (`MANUAL_SOURCE_GROUPS`, `MANUAL_CHAOS_SNIPPETS`, `RESEARCH_AGENTS`, `DOSSIER_OUTPUT_ITEMS`)
- **Current content:**
  - `manual-research-section.tsx:26`: `index="02" label="The Investigation"` — `"Six specialized AI agents research different sources..."`, renders `ManualResearchPanel` (second chaos panel), `AgentNetwork` (6 named agents `AGENT 01`–`AGENT 06` wired to `InterviewKGB · Synthesis Hub` with `"6 Agents Connected"`), and `InvestigationOutput` (second dossier preview with `"6 Agent Streams Synthesized"`).
  - `workflow-section.tsx:55`: ALSO `index="02" label="The Interview Intelligence Engine"` — `"Not random guesses. Research-backed question ranking."` with `STEP 01 — CANDIDATE EXPERIENCES`, `STEP 02 — ENGINEERING TEAM INTELLIGENCE`, `STEP 03 — ROLE-SPECIFIC QUESTION RANKING`.
- **Problem:**
  1. Two back-to-back sections both labeled `02` explain the exact same research workflow.
  2. `ManualResearchPanel` repeats the chaos browser tabs already shown in `ProblemSection` (`ChaosPanel`), breaking the transition after the Sun Tzu quote.
  3. `AgentNetwork`, `ResearchAgentNode`, `InvestigationSynthesis`, and `data/manual-research.ts` expose internal implementation details forbidden by strategic positioning: exact agent count (`6`), individual agent names/codes, internal synthesis hub orchestration, and exhaustive source inventories.
  4. `InvestigationOutput` duplicates the dossier showcase immediately before `DossierSection`.
- **Recommended action:** **Merge & Rewrite** into a single cohesive `#how-it-works` section (`02 // HOW IT WORKS`) directly following `SunTzuQuoteSection`. Retire `ManualResearchPanel`, `AgentNetwork`, `ResearchAgentNode`, `InvestigationSynthesis`, and `InvestigationOutput` (or replace the visual with a clean, customer-facing 3-stage value flow: **Scattered Company & Interview Signals → Specialized AI Agents & Machine-Learning Analysis → Ranked Intelligence Dossier**).
- **Proposed replacement:**
  - **Eyebrow:** `02 // HOW IT WORKS`
  - **Headline:** `You could research all of this yourself. But who has the time?`
  - **Supporting copy:**
    > Proper interview preparation goes far beyond reading the job description. Understanding the company, its engineering environment, the hiring team, and candidate-reported interview experiences—then connecting every signal to your specific role—takes hours of manual digging.
    >
    > **Interview KGB automates the entire investigation.** Specialized AI agents gather and cross-reference public signals while machine-learning analysis surfaces recurring patterns and ranks the technical topics and questions most relevant to your interview.
  - **3 Clean Customer-Facing Pillars (replacing both the 6-agent grid and duplicate workflow steps):**
    1. **01 — Candidate Experience Signals:** *Learn from people who already went through the process.* Surfaces candidate-reported interview stages, recurring technical topics, and documented questions where publicly available.
    2. **02 — Company & Engineering Context:** *Understand what the team actually builds and values.* Analyzes public engineering signals, technical priorities, and hiring-team context alongside your target role requirements.
    3. **03 — Evidence-Backed Ranking:** *Focus your prep time where it counts.* Machine-learning analysis connects the evidence to rank relevant interview questions and technical preparation priorities—clearly distinguishing documented findings from inferences.
  - **Mechanism Flow Diagram (retain and refine from `manual-research-section.tsx:82-129`):**
    `Company & Team Context + Candidate Experiences + Role Requirements` → `Specialized AI Agents & Machine-Learning Analysis` → `Evidence-Backed Interview Dossier`
  - **Closing Bar:** `Hours of manual research, condensed into one structured briefing. Know what deserves your preparation time before you walk in.`
- **Rationale:** Cuts ~3,000px of redundant scrolling, fixes duplicate `02` numbering, aligns `#how-it-works` navigation with the actual first solution section, hides internal agent architecture, and makes the time-saving + ML-ranking value proposition immediately clear.

---

#### Change 2 — Tighten Hero Copy, Fix Headline Grammar, and Add Pre-Launch CTA Microcopy
- **Priority:** Critical
- **Location:** `components/sections/hero-section.tsx` (`HeroSection`, lines 6–83)
- **Current content:**
  - Lines 26–32: `Know questions before you walk into the interview.`
  - Lines 37–52: Two long paragraphs (72 words) + `"Stop guessing. Start investigating."` + 3 `PROOF_POINTS`.
  - Lines 67–83: Two CTA buttons with zero supporting microcopy beneath them.
- **Problem:**
  1. `"Know questions before you walk into the interview."` drops the article `"the"`, reading slightly unnatural on the highest-visibility headline of the site.
  2. Two full paragraphs + tagline + 3 bullets create heavy vertical density above the fold, competing with the primary CTA and pushing the hero visual off-screen.
  3. Zero friction-reducing microcopy under `"Get Founder's Early Access"` leaves Kickstarter visitors uncertain whether clicking requires payment or signup commitment.
- **Recommended action:** **Rewrite & Shorten**.
- **Proposed replacement:**
  - **Eyebrow:** `AI-POWERED INTERVIEW INTELLIGENCE · KICKSTARTER PRE-LAUNCH`
  - **Headline (`<h1>`):**
    `Know the questions ` `<span className="text-emerald-400">before you walk into</span>` ` the interview.`
    *(Alternative if preserving user's emphasis: `Know the questions before you walk into the interview.`)*
  - **Subheadline (single tight paragraph, ~38 words):**
    `Interview KGB uses specialized AI agents and machine-learning analysis to investigate your target company, its engineering environment, role requirements, and candidate-reported interview experiences—turning scattered signals into ranked, evidence-backed interview intelligence.`
  - **Proof points (3 crisp scannable chips):**
    - `Candidate-reported interview experiences`
    - `Company & engineering team intelligence`
    - `Evidence-backed question & topic rankings`
  - **Primary CTA:** `Get Founder's Early Access →`
  - **Secondary CTA:** `See a Sample Dossier`
  - **CTA Microcopy (directly underneath buttons):** `Free Kickstarter pre-launch list · Early-bird access & beta invites · No payment required.`
- **Rationale:** Restores natural English rhythm to the `<h1>`, cuts above-the-fold copy by ~45% so the value proposition is grasped in under 5 seconds, introduces Kickstarter pre-launch framing immediately, and lowers email-signup anxiety right at the top CTA.

---

#### Change 3 — Remove Internal Engineering Telemetry & Arbitrary Match Percentages from Dossier Preview
- **Priority:** Critical
- **Location:**
  - `components/dossier/dossier-header.tsx` (`DossierHeader`, lines 25–91)
  - `components/dossier/dossier-preview.tsx` (`DossierPreview`, lines 18–178)
  - `components/dossier/dossier-finding.tsx` (`DossierFinding`, lines 25–43)
  - `components/dossier/dossier-module.tsx` (`DossierModule`)
  - `data/dossier.ts` (`DOSSIER_SAMPLE_META`, `DOSSIER_BATCH_SOURCES`, `DOSSIER_SAMPLE_QUESTIONS`, `DOSSIER_VERIFIED_SOURCES`, `DOSSIER_SCORE_DISCLOSURE`)
- **Current content:**
  - `dossier-header.tsx:25-28`: `run d646fc0f · depth: deep`, `18 collected`, `Version 2`, plus the 6-card `DOSSIER_BATCH_SOURCES` strip (`LinkedIn`, `Glassdoor`, `Job Description`, `Interviewer`, `LinkedIn Profiles`, `Deep Web Search`).
  - `dossier-preview.tsx:26`: `useState<DossierTab>("all")` (expands all 3 panels at once, creating a 2,640px desktop / 6,119px mobile wall).
  - `data/dossier.ts:201, 233, 255`: `94% MATCH`, `91% MATCH`, `88% MATCH`.
  - `data/dossier.ts:108, 131, 148, 154, 169`: Raw snake_case backend labels (`web_research · interview_report`, `linkedin_profiles`, `web_research · repositories`, `web_research · tech_stack`, `job_description`).
- **Problem:**
  1. `run d646fc0f`, `Version 2`, `18 collected`, snake_case kinds, and the 6-box internal ingestion strip expose internal pipeline plumbing and exhaustive source inventories rather than customer value.
  2. `94% MATCH` / `91% MATCH` / `88% MATCH` look like unsubstantiated statistical probabilities—triggering skepticism from senior engineers and forcing a defensive FAQ entry (`faq-match-percentage`).
  3. Defaulting the tab view to `"all"` creates massive vertical bloat and hides the highest-value deliverable (ranked interview questions) halfway down the frame.
- **Recommended action:** **Shorten, Clean & Reframe**.
- **Proposed replacement:**
  - **Dossier Header (`dossier-header.tsx`):** Replace `run d646fc0f · depth: deep` and `18 collected` with clean customer-facing metadata: `Target Role: Senior ML / GenAI Engineer` + `Status: Briefing Ready` + `Sample · Illustrative`. **Remove** the 6-card `DOSSIER_BATCH_SOURCES` ingestion bar from the marketing preview.
  - **Default Active Tab (`dossier-preview.tsx`):** Default to `"questions"` (`Ranked Questions & Topics`) with clean tabs: `Ranked Questions` | `Briefing Sections (5)` | `Supporting Sources` (or compact summary + top 3 ranked questions visible by default).
  - **Replace Numeric Percentages (`data/dossier.ts` & `dossier-finding.tsx`):** Replace `94% MATCH` / `91% MATCH` / `88% MATCH` with transparent, defensible evidence-strength labels:
    - `#01 — Agentic RAG Systems`: **`HIGH PRIORITY`** · `Strong Evidence Alignment`
    - `#02 — Embedding Infrastructure`: **`HIGH PRIORITY`** · `Strong Evidence Alignment`
    - `#03 — Cloud Deployment & MLOps`: **`PRIORITY TOPIC`** · `Role & Team Signal`
  - **Humanize Source Labels (`data/dossier.ts`):** Replace snake_case `kind` strings with plain English (`Candidate report`, `Engineering publication`, `Public repository`, `Team signal`, `Job description`).
  - **Update Disclosure (`DOSSIER_SCORE_DISCLOSURE`):**
    `"Illustrative sample briefing. Priority rankings reflect alignment with publicly available research signals—not a guaranteed prediction of exact interview questions."`
- **Rationale:** Keeps the authentic dark product aesthetic while removing internal plumbing, cutting mobile height by ~55%, putting the #1 deliverable (ranked interview questions) front and center, and eliminating engineer skepticism over made-up match percentages.

---

### C2. High Priority Changes

---

#### Change 4 — Fix Work-Email Friction & Strengthen Kickstarter Pre-Launch Framing in Early Access
- **Priority:** High
- **Location:**
  - `components/forms/early-access-form.tsx` (`EarlyAccessForm`, line 94)
  - `components/sections/early-access-section.tsx` (`EarlyAccessSection`, lines 6–11, 37–45, 78–81)
- **Current content:**
  - `early-access-form.tsx:94`: `placeholder="you@company.com"`
  - `early-access-section.tsx:42-45`: `"Interview KGB is preparing for its Kickstarter launch. Join the Founder's Early-Access List to receive:"` + 4 generic bullets.
- **Problem:**
  1. `you@company.com` asks job-seeking engineers to enter their current employer's email into an interview prep site—direct psychological friction right at the conversion input.
  2. The conversion pitch does not clearly articulate *why joining before Kickstarter launch matters* (limited early-bird reward window, early beta access to shape the tool before public launch).
- **Recommended action:** **Rewrite**.
- **Proposed replacement:**
  - **Input placeholder (`early-access-form.tsx:94`):** `placeholder="you@email.com"`
  - **Section Headline (`early-access-section.tsx:37-40`):** `Stop preparing blind. Get Founder's Early Access.`
  - **Intro Copy:** `We're preparing Interview KGB for Kickstarter. Join the free Founder's Early-Access List to be notified the moment the campaign opens—and get first access to early-bird rewards and beta testing.`
  - **Benefits List (concise, concrete):**
    - `First-day Kickstarter launch alert before early-bird tiers close.`
    - `Access to the Founder's Early-Bird offer.`
    - `Priority invitations to pre-launch beta testing.`
    - `Concise product milestones—no spam.`
  - **Disclosure (preserve verbatim intent):** `Free to join—no payment required. Joining the list does not automatically reserve a Kickstarter reward.`
- **Rationale:** Removes work-email hesitation at the exact point of form conversion and gives visitors a clear, honest reason to subscribe *now* rather than later.

---

#### Change 5 — Remove Unfinished `"Promotional Video Coming Soon"` Banner & Source Taxonomy Strip from Hero Frame
- **Priority:** High
- **Location:** `components/ui/promo-video-placeholder.tsx` (`PromoVideoPlaceholder`, lines 43, 128, 162–181)
- **Current content:**
  - Line 128: `6 sources cross-referenced · Ranked prep brief`
  - Lines 162–167: `Promotional Video Coming Soon` / `From 40+ scattered browser tabs to an evidence-backed interview dossier`
  - Lines 176–181: `SOURCES: LINKEDIN · GLASSDOOR · REDDIT · ENGINEERING BLOGS · JOB DESCRIPTION` / `GROUNDING: DIRECT EVIDENCE · INFERRED · GENERAL KNOWLEDGE`
- **Problem:**
  1. `"Promotional Video Coming Soon"` in the middle of the hero tells first-time visitors the page is incomplete before they have built trust.
  2. `"6 sources cross-referenced"` and the bottom list of 5 source platforms leak implementation enumeration directly in the hero.
- **Recommended action:** **Rewrite** (while keeping the replaceable `src` `<video>` slot intact).
- **Proposed replacement:**
  - **Right silhouette card (`line 128`):** `Signals cross-referenced · Ranked prep brief`
  - **Center overlay (`lines 162-167`, while `src` is unset):**
    - Eyebrow: `PRODUCT WALKTHROUGH · PRE-LAUNCH PREVIEW`
    - Subtext: `See how scattered company research becomes a ranked interview briefing`
    - *(Optional interactive improvement when implementing: make the placeholder frame link/scroll smoothly to `#the-dossier` with a subtle `"Preview the sample dossier below ↓"` cue until the real video `src` is wired in.)*
  - **Bottom metadata strip (`lines 176-181`):**
    - Left: `AI-POWERED INTERVIEW INTELLIGENCE · EVIDENCE-BACKED PREP`
    - Right: `DOCUMENTED FINDINGS · INFERRED SIGNALS · RANKED PRIORITIES`
- **Rationale:** Eliminates "under construction" friction above the fold and aligns hero visual metadata with the strategic positioning (no source counts or exhaustive platform lists).

---

#### Change 6 — Sharpen `ProblemSection` to Own Both Fragmentation & the Time Cost
- **Priority:** High
- **Location:**
  - `components/sections/problem-section.tsx` (`ProblemSection`, lines 18–53)
  - `components/visual/chaos-panel.tsx` (`ChaosPanel`, lines 20–93, 118–125)
- **Current content:**
  - `problem-section.tsx:33-51`: Mentions 40 browser tabs, Glassdoor, Reddit, ChatGPT, and evenings spent preparing without knowing what the engineering team cares about.
  - `chaos-panel.tsx:119`: `Unstructured Prep · 42 Open Tabs` (minor inconsistency: copy says `"40 browser tabs"` while visual says `"42 Open Tabs"` and cards say `+41 tabs`, `+29 tabs`, `+36 tabs`).
- **Problem:**
  1. Now that `ManualResearchPanel` is being removed to stop duplicating chaos, `ProblemSection` should cleanly absorb the core manual-research time pain (hours spent hunting across scattered sites and connecting dots) while staying punchy.
  2. Minor copy-to-visual friction (`40` vs `42` tabs) and `State A · Chaos` internal design-system jargon visible in the eyebrow metadata (`meta="State A · Chaos"`).
- **Recommended action:** **Rewrite & Polish**.
- **Proposed replacement:**
  - **SectionIndex (`problem-section.tsx:18-23`):** `index="01"` `label="The Problem"` `meta="Preparation Blind Spots"` *(remove internal design-brief term `"State A · Chaos"` from customer UI)*.
  - **Headline (keep—it is strong):** `You're practicing answers. But are you practicing for the right questions?`
  - **Body (tightened, absorbing the manual-research time argument cleanly):**
    > Dozens of browser tabs open. One review says System Design. Another thread says algorithms. Generic AI gives you the same 50-question list every other candidate gets.
    >
    > Properly investigating a company, its engineering team, and past candidate experiences takes hours of manual digging—and most engineers still walk into the room guessing what actually matters.
  - **Callout Box:** `The problem isn't your engineering skill. It's preparing without real intelligence on the company interviewing you.`
  - **ChaosPanel header (`chaos-panel.tsx:119`):** Change `Unstructured Prep · 42 Open Tabs` to `Fragmented Prep · 40+ Open Tabs` so visual and copy match.
- **Rationale:** Establishes `ProblemSection` as the single, high-impact owner of both "preparing blind" and "manual research takes too much time," and removes internal design jargon (`State A · Chaos`) from user-facing chrome.

---

#### Change 7 — Reframe Empty Video Placeholders in `TestimonialsSection` Until Real Media Exists
- **Priority:** High
- **Location:**
  - `components/sections/testimonials-section.tsx` (`TestimonialsSection`, lines 15–56)
  - `components/testimonials/testimonial-video.tsx` (`TestimonialVideo`, `TestimonialCard`, lines 31–68)
- **Current content:**
  - `testimonial-video.tsx:64-67`: Renders a large 16:9 dark box with a non-clickable play button and `VIDEO TESTIMONIAL · MEDIA SLOT READY` above each of the 3 quotes.
- **Problem:** Three prominent, non-interactive `"MEDIA SLOT READY"` placeholders look like broken or unfinished UI to a prospective Kickstarter backer—undermining trust right at the credibility section.
- **Recommended action:** **Rewrite / Conditionally Render**.
- **Proposed replacement:**
  - Keep `src` video support inside `TestimonialCard` so real videos drop in immediately when recorded, **but** when `src` is undefined, omit the empty `"MEDIA SLOT READY"` player box and render high-contrast editorial testimonial cards (quote + engineer name + role + subtle `Rockstar Programmer Mentoring Client` tag).
  - **Section Index:** Update `index` to match the streamlined order (`05 // THE EXPERIENCE BEHIND THE METHOD`), remove `"Mentoring Origins"` ambiguity if desired, and keep the mandatory `TESTIMONIAL_DISCLOSURE` prominently visible directly below the cards:
    `"These testimonials describe experiences with Rockstar Programmer mentoring and interview preparation. They are not direct reviews of Interview KGB."`
- **Rationale:** Real quotes from named engineers build genuine credibility; three dead play buttons labeled `"media slot ready"` hurt credibility. Conditional rendering preserves the video architecture without hurting pre-launch trust today.

---

### C3. Medium Priority Changes

---

#### Change 8 — Remove Internal Design-Brief Jargon from Section Eyebrows & Sync Section Numbering
- **Priority:** Medium
- **Location:**
  - `components/sections/problem-section.tsx:22` (`meta="State A · Chaos"`)
  - `components/sections/dossier-section.tsx:22` (`meta="State B · Intelligence"`)
  - `components/sections/manual-research-section.tsx:26` & `components/sections/workflow-section.tsx:55` (duplicate `index="02"`)
  - `components/sections/comparison-section.tsx:37`
  - `components/sections/testimonials-section.tsx:16`
  - `components/sections/audience-section.tsx:23`
  - `components/sections/early-access-section.tsx:31`
  - `components/sections/faq-section.tsx:21`
- **Current content:** `State A · Chaos`, `State B · Intelligence`, and duplicate `02` indices.
- **Problem:** `"State A · Chaos"` and `"State B · Intelligence"` are internal creative-brief labels that mean nothing to a visiting software engineer. Duplicate `02` numbering looks like a QA oversight.
- **Recommended action:** **Rewrite** all section indices sequentially (`01` through `07` across numbered sections, keeping Hero and Sun Tzu unnumbered) with customer-meaningful `meta` labels:
  - `01 // THE PROBLEM` · `Preparation Blind Spots`
  - `02 // HOW IT WORKS` · `Automated Investigation`
  - `03 // THE INTELLIGENCE DOSSIER` · `Sample Briefing`
  - `04 // GENERIC AI VS. INTERVIEW KGB` · `Why Specific Research Wins`
  - `05 // THE EXPERIENCE BEHIND THE METHOD` · `Built From Real Coaching`
  - `06 // WHO IT'S FOR` · `Experienced Engineers`
  - `07 // FOUNDER'S EARLY ACCESS` · `Kickstarter Pre-Launch`
  - `08 // FAQ` · `Scope & Transparency`
- **Rationale:** Clean, sequential editorial numbering reinforces precision and craftsmanship—matching the intelligence-dossier brand promise.

---

#### Change 9 — Update FAQ to Reflect Evidence-Strength Tiers & Add Kickstarter/Public-Data Clarity
- **Priority:** Medium
- **Location:** `data/faq.ts` (`FAQS`, lines 7–44)
- **Current content:**
  - `faq-match-percentage` (lines 15–19): `"What does the match percentage mean?"`
  - `faq-vs-chatgpt` (lines 33–37): Repeats the same list of inputs already covered in `ComparisonSection`.
- **Problem:**
  1. Once arbitrary percentages (`94% MATCH`) are replaced with qualitative evidence-alignment tiers (Change 3), `"What does the match percentage mean?"` becomes obsolete.
  2. A pre-launch Kickstarter visitor frequently wonders about **data ethics/privacy** (e.g., *"Does this use private company data or only public sources?"*) and **what happens when I join early access**.
- **Recommended action:** **Rewrite**.
- **Proposed replacement for `faq-match-percentage`:**
  - **Q:** `How does Interview KGB rank questions and topics?`
  - **A:** `Machine-learning analysis scores topics based on how strongly they align with available company, engineering, role, and candidate-reported signals. Rankings reflect research alignment—not a guaranteed probability that a specific question will be asked.`
- **Proposed addition or refinement for `faq-real-experiences`:**
  - **Q:** `Does it use real interview experiences—and only public sources?`
  - **A:** `Yes. Interview KGB analyzes publicly available candidate reports, engineering signals, and role requirements where relevant information exists. It never accesses private accounts or confidential data, and clearly distinguishes documented experiences from research-based inferences.`
- **Rationale:** Proactively addresses the #1 privacy/skepticism objection from software engineers while staying 100% truthful about public sources and non-guaranteed predictions.

---

#### Change 10 — Sharpen `ComparisonSection` & Eliminate Redundant Bullet Phrasing
- **Priority:** Medium
- **Location:** `components/sections/comparison-section.tsx` (`ComparisonSection`, lines 5–26, 48–53)
- **Current content:**
  - Generic AI row 04: `"Manual research across multiple sources."`
  - Interview KGB row 03: `"Hiring team and engineering footprint analysis."`
- **Problem:** Row 04 on the left (`Manual research across multiple sources`) pairs awkwardly against row 04 on the right (`Ranked, source-supported preparation topics`), and `"engineering footprint analysis"` is slightly jargon-heavy compared to the clear benefit.
- **Recommended action:** **Rewrite** rows into direct, parallel 1-to-1 contrasts.
- **Proposed replacement (`COMPARISON_ROWS`):**
  1. `Broad, generic interview questions` ↔ `Company- and role-specific interview intelligence`
  2. `No awareness of past candidate loops` ↔ `Insights from candidate-reported interview experiences`
  3. `Zero visibility into the engineering team` ↔ `Context on the company's engineering environment & priorities`
  4. `Unranked lists you have to verify manually` ↔ `Ranked preparation priorities backed by supporting evidence`
- **Rationale:** Parallel 1-to-1 contrasts read faster and sharpen the exact differentiation against ChatGPT.

---

### C4. Low Priority Changes

---

#### Change 11 — Align Page SEO/OpenGraph Metadata & Navigation/Footer Anchors
- **Priority:** Low
- **Location:**
  - `app/page.tsx` (`metadata`, lines 16–28)
  - `app/layout.tsx` (`metadata`, lines 15–30)
  - `data/navigation.ts` (`NAVIGATION`, `PRIMARY_CTA`)
  - `components/layout/site-footer.tsx` (`FOOTER_LINKS`, lines 3–10)
- **Current content:**
  - `metadata.description`: `"Investigate companies, discover documented interview experiences and prepare strategically for your next technical interview with Interview KGB."`
  - `data/navigation.ts`: Links to `#how-it-works`, `#the-dossier`, `#testimonials`, `#faq`.
- **Problem:** Page metadata does not mention AI-powered interview intelligence or Kickstarter early access; `app/page.tsx` duplicates `metadata` already defined in `app/layout.tsx`. Once `ManualResearchSection` merges into `#how-it-works`, navigation links will cleanly map 1-to-1 to the page flow.
- **Recommended action:** **Rewrite** metadata and verify anchor alignment.
- **Proposed replacement (`metadata.description`):**
  `"AI-powered interview intelligence for experienced software engineers. Specialized AI agents and machine-learning analysis turn company research and candidate-reported experiences into ranked interview briefings. Join the Kickstarter early-access list."`
- **Rationale:** Improves link-preview click-through rate when shared on Reddit, Hacker News, LinkedIn, or Kickstarter pre-launch outreach.

---

#### Change 12 — Refine `AudienceSection` Scannability
- **Priority:** Low
- **Location:** `components/sections/audience-section.tsx` (`AudienceSection`, lines 4–10, 50–52)
- **Current content:** Heading is `"Built for engineers who already know how to build software."` and the right column label immediately repeats `"BUILT FOR"` above 5 bullets.
- **Problem:** Redundant `"Built for"` label right next to `"Built for engineers..."` headline.
- **Recommended action:** **Shorten / Polish**.
- **Proposed replacement:** Change the right-column mono label (`line 51`) from `"Built for"` to `"Ideal for"`.
- **Rationale:** Eliminates awkward verbal repetition while preserving the strong editorial layout.

---

## D. Repetition and Content Consolidation

Currently, **7 core topics are repeated across 2 to 5 different sections**. Use this ownership matrix so every topic has **one authoritative home** and zero filler elsewhere:

| Topic | Currently Repeated In | Single Authoritative Owner | Action on Other Sections |
| :--- | :--- | :--- | :--- |
| **1. Open tabs / fragmented prep chaos** | `Hero` (video card), `ProblemSection` (`ChaosPanel`), `ManualResearchSection` (`ManualResearchPanel` + closing bar), `DossierSection` (intro) | **`ProblemSection` (`#the-problem`)** | Remove `ManualResearchPanel` completely; remove `"Stop jumping between browser tabs..."` filler from `DossierSection` intro. |
| **2. Manual research takes hours** | `ProblemSection`, `ManualResearchSection` (intro + Stage 01 + closing bar), `ComparisonSection` | **`How It Works` (`#how-it-works`, merged)** *(with a 1-sentence setup in `ProblemSection`)* | Keep the time-cost hook (`"You could research all of this yourself. But who has the time?"`) as the opening of `#how-it-works`. |
| **3. How the AI investigation works** | `Hero` (2 paragraphs), `ManualResearchSection` (intro + mechanism + 6-agent network + synthesis hub), `WorkflowSection` (3 steps), `FAQ` | **`How It Works` (`#how-it-works`, merged)** | Keep Hero to 1 concise sentence; delete duplicate `WorkflowSection` and internal 6-agent network; keep FAQ answer to 2 sentences. |
| **4. What the Dossier contains** | `ManualResearchSection` (`InvestigationOutput` mini-dossier), `DossierSection` (`DossierPreview` full dossier + 5 modules) | **`DossierSection` (`#the-dossier`)** | Remove `InvestigationOutput` mini-dossier from `#how-it-works` so `#the-dossier` is the single dramatic product reveal. |
| **5. Generic AI / ChatGPT contrast** | `ProblemSection`, `ChaosPanel`, `DossierSection`, `ComparisonSection`, `FAQ` | **`ComparisonSection` (`#the-difference`)** | Mention ChatGPT only briefly in `ProblemSection` as part of the current workflow; let `#the-difference` own the full structured contrast. |
| **6. Evidence grounding (`Direct Evidence` vs. `Inferred`)** | `Hero` (video footer), `ManualResearchSection`, `WorkflowSection`, `DossierSection` (legend + cards + footer), `FAQ` | **`DossierSection` (`#the-dossier`)** | Remove from Hero video footer; mention once in `#how-it-works` Step 03 and showcase visually inside `#the-dossier`. |
| **7. Kickstarter Early-Access benefits** | `Hero` (missing details), `ManualResearchSection` (CTA block), `EarlyAccessSection`, `FAQ`, `SiteFooter` | **`EarlyAccessSection` (`#early-access`)** *(with 1-line microcopy in Hero)* | Remove the extra mid-page CTA banner at the bottom of `ManualResearchSection` if page height is shortened, or keep it minimal without repeating the full pitch. |

---

## E. Copywriting Recommendations

### 1. Headlines & Subheadings (Concise, Specific, Benefit-First)

| Section | Recommended Headline | Recommended Supporting Line |
| :--- | :--- | :--- |
| **Hero** | `Know the questions before you walk into the interview.` | `Interview KGB uses specialized AI agents and machine-learning analysis to investigate your target company, its engineering environment, role requirements, and candidate-reported interview experiences—turning scattered signals into ranked, evidence-backed interview intelligence.` |
| **01 // The Problem** | `You're practicing answers. But are you practicing for the right questions?` *(Keep)* | `Dozens of open tabs, conflicting threads, and generic question lists waste your evenings—leaving you guessing what the hiring team actually cares about.` |
| **Strategic Pivot** | `“If you know the enemy and know yourself, you need not fear the result of a hundred battles.”` — Sun Tzu *(Keep)* | *(None—let the quote breathe as a pure editorial transition.)* |
| **02 // How It Works** | `You could research all of this yourself. But who has the time?` *(Keep)* | `Specialized AI agents gather and cross-reference public signals while machine-learning analysis surfaces recurring patterns and ranks what deserves your preparation time.` |
| **03 // The Dossier** | `Your interview research. Organized into one briefing.` *(Keep)* | `See what an Interview KGB briefing looks like—with ranked questions, company and engineering context, and clear source-linked evidence.` |
| **04 // Comparison** | `ChatGPT gives you questions. Interview KGB investigates the company.` *(Keep)* | `Generic AI produces plausible checklists for any role. Company-specific, evidence-backed research gives your preparation a real advantage.` |
| **05 // Credibility** | `Years of helping engineers prepare for the interview game.` *(Keep)* | `Built from practical experience coaching software engineers through technical loops and hiring evaluations.` |
| **06 // Who It's For** | `Built for engineers who already know how to build software.` *(Keep)* | `Designed for experienced software engineers targeting competitive roles—not another beginner coding course or generic question bank.` |
| **07 // Early Access** | `Stop preparing blind. Get Founder's Early Access.` | `We're preparing Interview KGB for Kickstarter. Join free for day-one launch alerts, Founder's Early-Bird access, and priority beta invites.` |

### 2. Recommended CTAs & Microcopy

- **Header CTA:** `Get Early Access` *(keep concise for navbar width)*
- **Hero Primary CTA:** `Get Founder's Early Access →`
- **Hero Secondary CTA:** `See a Sample Dossier`
- **Hero CTA Microcopy:** `Free Kickstarter pre-launch list · Early-bird access & beta invites · No payment required.`
- **Form Input Placeholder:** `you@email.com` *(never `you@company.com`)*
- **Form Submit Button:** `Join Founder's Early Access →`
- **Form Reassurance Line:** `Free to join—no payment required. Joining the list does not automatically reserve a Kickstarter reward.`

---

## F. Final Implementation Checklist

Use this prioritized checklist to execute the audit cleanly in a follow-up implementation session:

### Phase 0 — Structural Consolidation (Critical)
- [ ] **Merge `ManualResearchSection` and `WorkflowSection`** into a single `#how-it-works` section (`02 // HOW IT WORKS`) positioned immediately after `SunTzuQuoteSection` in `app/page.tsx`.
- [ ] **Remove duplicate chaos and duplicate dossier blocks:** Remove `ManualResearchPanel` (second chaos tab stack) and `InvestigationOutput` (second dossier preview) from `#how-it-works`.
- [ ] **Remove exposed internal agent architecture:** Remove `AgentNetwork`, `ResearchAgentNode`, `InvestigationSynthesis`, and `RESEARCH_AGENTS` from customer-facing UI; replace with the 3 customer-facing intelligence pillars + the clean 3-step mechanism visual (`Company & Team Context + Candidate Experiences + Role Requirements → Specialized AI Agents & Machine-Learning Analysis → Evidence-Backed Interview Dossier`).
- [ ] **Clean unused files/exports** once merged (`components/investigation/*`, `data/manual-research.ts`, or keep only the refactored mechanism/workflow component) and verify zero dead imports.

### Phase 1 — Hero & Dossier Conversion Polish (Critical)
- [ ] **Update `HeroSection` (`components/sections/hero-section.tsx`):** Polish `<h1>` (`"Know the questions before you walk into the interview."`), condense the two body paragraphs into one sharp paragraph, update eyebrow to include `Kickstarter Pre-Launch`, update secondary CTA to `"See a Sample Dossier"`, and add the 1-line free pre-launch microcopy beneath the CTAs.
- [ ] **Update `PromoVideoPlaceholder` (`components/ui/promo-video-placeholder.tsx`):** Replace `"Promotional Video Coming Soon"` with `"Product Walkthrough · Pre-Launch Preview"`, remove `"6 sources cross-referenced"` and the exhaustive bottom source-platform list.
- [ ] **Clean `DossierHeader`, `DossierPreview`, `DossierFinding`, and `data/dossier.ts`:**
  - Remove `run d646fc0f · depth: deep`, `Version 2`, `18 collected`, and the 6-card `DOSSIER_BATCH_SOURCES` ingestion strip.
  - Default `DossierPreview` tab to `"questions"` (`Ranked Questions`) so the #1 deliverable appears immediately and vertical height shrinks dramatically.
  - Replace numeric match percentages (`94% MATCH`, `91% MATCH`, `88% MATCH`) with qualitative evidence-strength labels (`High Priority` / `Strong Evidence Alignment`).
  - Replace snake_case `kind` tags (`web_research · tech_stack`, `linkedin_profiles`, etc.) with clean human-readable labels.
  - Preserve the explicit `Sample · Illustrative` badge and non-prediction disclosure.

### Phase 2 — Trust, Pre-Launch Conversion & Copy Tightening (High / Medium)
- [ ] **Update `EarlyAccessForm` (`components/forms/early-access-form.tsx`):** Change email placeholder from `you@company.com` to `you@email.com`.
- [ ] **Update `EarlyAccessSection` (`components/sections/early-access-section.tsx`):** Sharpen headline and Kickstarter pre-launch benefits while preserving the `"No payment required"` / `"does not automatically reserve a Kickstarter reward"` disclosure.
- [ ] **Update `ProblemSection` & `ChaosPanel`:** Replace internal `meta="State A · Chaos"` with `meta="Preparation Blind Spots"`, align `"40+ Open Tabs"` across copy and visual, and fold the manual-research time cost cleanly into the narrative.
- [ ] **Update `TestimonialCard` (`components/testimonials/testimonial-video.tsx`):** Render clean editorial quote cards when `src` is undefined instead of empty `"MEDIA SLOT READY"` players, while keeping `<video controls>` support ready for real video files and preserving the Rockstar Programmer mentoring disclosure verbatim.
- [ ] **Fix sequential section numbering** (`01` through `08`) across all section components and remove internal `"State B · Intelligence"` metadata from `DossierSection`.
- [ ] **Update `ComparisonSection` (`components/sections/comparison-section.tsx`)** with parallel 1-to-1 contrast rows.
- [ ] **Update `data/faq.ts`:** Replace `"What does the match percentage mean?"` with `"How does Interview KGB rank questions and topics?"` and clarify public-sources-only research.
- [ ] **Polish `AudienceSection` (`"Ideal for"`) and page `metadata`** in `app/layout.tsx` / `app/page.tsx`.

### Phase 3 — Verification
- [ ] Run `tsc --noEmit`, `eslint`, and `next build`.
- [ ] Verify all header/footer anchor links (`#how-it-works`, `#the-dossier`, `#testimonials`, `#faq`, `#early-access`) jump cleanly to the right sections.
- [ ] Verify desktop (`1440px`, `1024px`), tablet (`768px`), and mobile (`390px`) layouts for zero horizontal overflow and dramatically reduced scroll depth.
- [ ] Confirm all mandatory transparency disclosures remain visible:
  - Sample dossier clearly labeled illustrative and non-predictive.
  - Mentoring testimonials clearly disclosed as Rockstar Programmer mentoring experiences, not Interview KGB reviews.
  - Pre-launch signup clearly states no payment is required and does not reserve a Kickstarter reward.
