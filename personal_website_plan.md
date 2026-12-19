# Personal Website Design & Implementation Plan — Daniele Galluccio (Finalized)

> [!IMPORTANT]
> **Executive Objective:** Establish a high-authority digital presence as a **Banking Technology Executive, Non-Executive Director, Keynote Speaker, and Expert Advisor**—subtly yet unmistakably demonstrating readiness for **Director / CIO & Board mandates across global and MENA/GCC banking hubs**.

---

## 1. Strategic Positioning & Value Narrative

Rather than explicitly advertising a job search, the site builds an **undeniable executive argument** around rare cross-domain proof points drawn from your CV:

- **Tier-1 Banking Breadth & Scale:** Deep track record spanning **Retail Banking, Business Banking, and Capital Markets** (Derivatives, Fixed Income, Credit, FX, global trade stores processing 2.5B+ records / ~21M daily)—currently leading enterprise engineering across **6 banking brands serving 28M+ customers and 7B annual logons**.
- **P&L, Governance & Transformation Muscle:** Managed **£70M budgets**, M&A technology due diligence, vendor/MSA governance, and global teams of **300–400+ engineers** across the UK, EMEA, India, USA, and APAC—delivering **multimillion-pound savings**, **30% faster delivery cycles**, **87% defect reduction**, and **3 industry awards in 2 years**.
- **Subtle Global & MENA Resonance:** Highlighting cross-border leadership across Europe, EMEA, and international banking forums—including the **Middle East Banking Innovation Summit (MEBIS)** and prior international banking engagements (e.g., Deutsche Bank, Merrill Lynch, AKBANK)—paired with Executive MBA, TOGAF 9, and Corporate Finance credentials.

---

## 2. Finalized Site Architecture & Content Blueprint

A focused, single-page executive dossier built for 60-second C-suite scanning, with interactive modals/drawers for deeper exploration.

```mermaid
flowchart TD
    Nav["Sticky Glass Nav · Theme Toggle · Quick CTAs"] --> Hero["1. Executive Hero & Impact Bar"]
    Hero --> Speaking["2. Public Speaking & Thought Leadership"]
    Speaking --> NED["3. Non-Executive Director & Board Advisory"]
    NED --> Expert["4. Expert Contributor & Industry Voice"]
    Expert --> Career["5. Executive Career Arc & Credentials"]
    Career --> Engage["6. Embedded Booking & Engagement Hub"]

    Engage --> TidyCal["Embedded TidyCal Widget (On-Page / Modal)"]
    Engage --> Form["Netlify Inquiry Form (Speaking / Board / Executive)"]
    Engage --> LinkedIn["Follow on LinkedIn"]
```

### Section 1: Executive Hero & Impact Signal Bar
- **Eyebrow:** `Banking Technology Executive · Non-Executive Director · International Speaker`
- **Headline:** Authoritative, value-led statement (e.g., *"Scaling regulated banking platforms, AI transformation, and engineering excellence at enterprise scale."*)
- **Subheadline:** Concise synthesis of 25+ years across Retail, Business Banking & Capital Markets, board governance, and global modernization.
- **Portrait:** Framed editorial portrait with subtle ambient lighting.
  > [!NOTE]
  > **Profile Photo Note:** LinkedIn CDN URLs (`media.licdn.com`) use expiring signed tokens that break if hotlinked directly. We will wire the layout to a local asset (`public/assets/images/profile.jpg`) so it loads instantly and reliably—you can drop your downloaded LinkedIn photo there anytime (and we will include an elegant high-contrast fallback until the file is added).
- **Primary CTAs:** `Book a Session` (opens embedded TidyCal) · `Invite to Speak` (scrolls/pre-selects inquiry form) · `Follow on LinkedIn`.
- **Impact Signal Strip (4 Scannable Proof Points):**
  - **28M+ Customers & 7B Annual Logons** — Multi-brand Tier-1 banking platforms
  - **300–400+ Global Engineers** — Scaled across UK, EMEA, India, USA & APAC
  - **£70M Budget & M&A Advisory** — Strategic due diligence & multimillion-pound savings
  - **3 Industry Awards (2 Years)** — Award-winning engineering & mobile cybersecurity transformation

### Section 2: Public Speaking & Thought Leadership (Flagship Pillar)
Designed to establish authority as an international voice in banking transformation, AI, and mobile cybersecurity:
- **Featured Engagements (Initial 3 — backed by a clean `public/js/data.js` array so adding talks takes 10 seconds):**
  1. **Middle East Banking Innovation Summit (MEBIS)** — *Banking Modernization & Digital Leadership* (signals direct engagement with the MENA banking ecosystem).
  2. **FinovateEurope** — *Banking Risk, Operational Resilience & Emerging Technology* (positions you at the intersection of fintech innovation and Tier-1 governance).
  3. **droidcon London / TechLead Summit** — *Scaling Mobile DevEx, Cybersecurity & Engineering Leadership* (demonstrates deep practitioner credibility across 400+ mobile engineers).
- **Signature Keynote & Panel Themes (Bento Grid):**
  - *From AI Experimentation to Production Impact in Regulated Banking* (Agents, MCP, RAG, governance)
  - *Mobile Cybersecurity & Enterprise Resilience at Scale*
  - *Closing the Gap Between Platform Health, DevEx & Business Velocity*
  - *Boardroom Technology Governance & M&A Technical Due Diligence*
- **Interactive Speaker Kit (`<dialog>` modal):** One-click view/copy of short & long executive bios + topic list for conference organizers.

### Section 3: Non-Executive Director (N.E.D.) Experience (NDA-Safe)
- **Positioning:** Dedicated boardroom section highlighting **6+ years of continuous Non-Executive Director experience** (since 2019), strictly respecting NDAs without naming confidential entities.
- **Scope & Value Pillars (3-Column Architectural Grid):**
  - **Cross-Industry Breadth:** Board-level counsel spanning diverse high-growth sectors and technology-intensive businesses across the UK and Europe.
  - **Early-Stage to Scale-Up Maturity:** Guiding founders and boards from **Seed stage through commercial scaling**, translating technical strategy into investor-ready roadmaps and commercial ROI.
  - **IP, Innovation & Recognition:** Hands-on technology governance supporting **patent achievement**, architecture defensibility, regulatory readiness, and **industry award recognition**.

### Section 4: Expert Contributor & Industry Voice
Showcasing external validation as a sought-after subject-matter authority:
- **GLG (Gerson Lehrman Group):** Expert advisor delivering institutional and executive insights on banking technology, AI transformation, and enterprise architecture.
- **OfficeHours:** Executive advisory and strategic consultation for technology leaders and founders.
- **CodeMentor — 5-Star Rated Mentor:** Top-rated engineering leadership and architecture mentorship.
- **Currnt.com & Technical Community:** Expert panel contributor on Currnt.com, alongside open-source and technical community recognition (GitHub Arctic Code Vault Contributor; Top 15% StackOverflow contributor on Ant/XPath).

### Section 5: Executive Career Arc ("A Nod to Work Experience")
Deliberately concise—highlighting strategic scope rather than a full resume, with a direct link to LinkedIn for complete history:
1. **Head of Software Engineering — Lloyds Banking Group** *(2022–Present)*: Enterprise engineering across 6 brands (28M+ customers, 7B annual logons), AI productionization, 30% cycle-time improvement across 400 mobile engineers, and strategic M&A technology due diligence.
2. **VP of Software Engineering (PVAI) — Genpact** *(2021–2022)*: Delivered the first AI-powered end-to-end pharmacovigilance SaaS platform; led ~300 engineers across India, USA, and Israel.
3. **Chief of Software Engineering — MyMeds&Me** *(2016–2020)*: Board-level technology leadership, public cloud migration, ML integration, compliance/BC governance, and global delivery scaling.
4. **CTO — Kavamala & Earlier Banking Advisory** *(1997–2016)*: Architected a Tier-1 bank's global trade store (2.5B+ records; Deutsche Bank), delivered £500k+/yr savings and 87% defect reduction (Tesco e-commerce), and advised major international institutions including **Merrill Lynch**, **Deutsche Bank**, and **AKBANK**.
- **Compact Executive Credentials Strip:** Executive MBA (*Quantic*), Computer Engineering (*Politecnico di Torino*), **TOGAF 9**, **CFI Corporate Finance Foundations**, **Harvard ManageMentor (Change Management)**, **Agentic AI (Google/Kaggle)**, plus multilingual fluency (*English, Italian, French*).

### Section 6: Embedded Booking & Engagement Hub
- **Embedded TidyCal Scheduler (No Redirect):**
  - Embeds `https://tidycal.com/danielegalluccio` directly via TidyCal's official embed container (`<div class="tidycal-embed" data-path="danielegalluccio"></div>`), **lazy-loaded** via `IntersectionObserver` or when opening the Booking Modal so initial page load stays blazing fast.
  - Also accessible directly from the sticky header/hero `Book a Session` CTA (opens smoothly in-page or scrolls directly into the embedded widget).
- **Direct Executive & Speaking Inquiry Form (Upgraded Netlify Forms):**
  - Builds directly on your existing `data-netlify="true"` form in [public/index.html](file:///Users/daniele/ws/danielegalluccio.github.com/public/index.html).
  - Pre-selectable inquiry tracks: `Speaking / Keynote Invitation`, `Board / Advisory / Executive Mandate`, `Expert Consultation`, `General Inquiry`.
  - Includes honeypot spam field + client-side validation + smooth AJAX submission confirmation (no jarring page reload) while preserving full Netlify Form capture.
  - Keeps personal phone number private (omitted from public HTML); optional clean email reference via form or obfuscated mailto.
- **Persistent LinkedIn Follow CTA:** High-visibility LinkedIn link in navbar, career section, and footer (`https://www.linkedin.com/in/danielegalluccio`).

---

## 3. Visual System, Theme Toggle & Cool Modern Effects

### Dual Theme System (Light / Dark Toggle)
- **Dark Mode ("Sovereign Editorial"):** Deep obsidian/midnight navy (`#080C14`), crisp warm ivory text (`#F4F2EC`), champagne gold accents (`#D4AF6A`), hairline translucent borders (`rgba(255,255,255,0.08)`).
- **Light Mode ("Swiss Banking Minimal"):** Warm alabaster canvas (`#F8F7F4`), deep midnight ink (`#0F172A`), refined deep navy & muted bronze-gold accents (`#9A7432`), crisp architectural hairline borders (`rgba(15,23,42,0.09)`).
- **Smart Persistence:** Reads `localStorage` first, falls back to `prefers-color-scheme`, and applies the theme attribute in an inline `<head>` script before first paint so there is **zero theme flash (FOUC)**.

### Typography (Zero-Bloat System + Google Fonts Preconnect)
- **Display Headings:** `Newsreader` (or `Instrument Serif`) — editorial boardroom authority.
- **Body & UI:** `Inter` / `Plus Jakarta Sans` — sharp, modern legibility.
- **Metadata / Eyebrows / Locations:** `JetBrains Mono` — refined technical precision.

### Signature Visual Effects (Pure CSS + Lightweight Vanilla JS)
All effects are GPU-composited, fast on mobile, and automatically tone down under `prefers-reduced-motion: reduce`:
1. **Subtle Interactive Hero Mesh:** Soft, architectural ambient gradient that responds subtly to pointer movement in both dark and light themes.
2. **Cursor-Tracking Spotlight Borders:** Bento cards (Speaking, N.E.D., Expert Contributor, Metrics) illuminate with a subtle radial border sheen following the mouse.
3. **Scroll-Driven Reveals & Top Reading Progress Bar:** Modern CSS scroll-driven progress + staggered intersection reveals with smooth cubic-bezier motion.
4. **Animated Metric Counters:** Executive impact numbers (`28M+`, `7B`, `£70M`, `400+`, `87%`) smoothly animate into view once when scrolled into viewport.
5. **Native `<dialog>` Modals with `@starting-style` Transitions:** Smooth backdrop blur and scale-in animations for the Speaker Kit and Quick-Booking modal without external modal libraries.
6. **Magnetic Hover & Sliding Filter Pills:** Tactile micro-interactions on primary buttons and Speaking/Contributor tabs.

---

## 4. Plain HTML/CSS/JS Workspace Structure & Netlify Setup

Everything stays clean, zero-build, and immediately deployable on Netlify from `public/`:

```text
/Users/daniele/ws/danielegalluccio.github.com/
├── netlify.toml                  # Publish dir = "public", headers (CSP allowing TidyCal), redirects
├── netlify/functions/            # Kept intact for future serverless extensions
└── public/
    ├── index.html                # Semantic HTML5, JSON-LD Person schema, OpenGraph tags, Netlify Form
    ├── css/
    │   ├── tokens.css            # Light/dark CSS custom properties, typography & spacing scale
    │   ├── styles.css            # Responsive layout, bento grids, editorial components
    │   └── effects.css           # Spotlight cards, ambient hero mesh, scroll reveals, dialog transitions
    ├── js/
    │   ├── data.js               # Structured data for Talks, Expert Badges, Career Arc (easy to edit!)
    │   └── main.js               # Theme toggle, spotlight glow, counters, modals, lazy TidyCal, Netlify AJAX form
    └── assets/
        ├── images/
        │   ├── profile.jpg       # Local copy of LinkedIn headshot (with clean fallback if absent)
        │   └── og-card.svg/.png  # Social preview card for LinkedIn & WhatsApp link shares
        └── favicon.svg           # Minimal geometric "DG" monogram favicon
```

### Netlify Configuration Details (`netlify.toml`)
- `publish = "public"` (no build command needed; instant deploys).
- **Security Headers:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a **TidyCal-compatible Content Security Policy** explicitly permitting `https://tidycal.com` and `https://asset-tidycal.b-cdn.net` in `script-src`, `style-src`, and `frame-src` so the embedded scheduler works seamlessly.
- **SEO & Shareability:** Rich `Person` JSON-LD schema + OpenGraph/Twitter meta tags so sharing your URL on LinkedIn or WhatsApp renders an executive preview card.
- **Legacy Cleanup:** Retain or note removal of unused `_config.yml` (Jekyll file not needed on Netlify).

---

## 5. Build & Verification Checklist (Ready on Approval)

1. **Scaffold & Style System:** Create `netlify.toml` and `public/` structure (`tokens.css`, `styles.css`, `effects.css`) following modern web standards (native `<dialog>`, logical properties, WCAG AA contrast in both light & dark modes).
2. **Content & Data Layer:** Populate `public/js/data.js` and `public/index.html` with all refined copy, NDA-safe N.E.D. framing, speaking cards, expert badges, concise career arc, and JSON-LD SEO metadata.
3. **Interactive Features:** Wire light/dark theme toggle, spotlight cards, metric counters, Speaker Kit modal, lazy-loaded embedded TidyCal scheduler, and AJAX Netlify Forms submission.
4. **Visual & Browser Verification:** Serve `public/` locally and verify desktop + mobile layouts, light/dark modes, embedded TidyCal rendering, keyboard accessibility, and zero console errors.
