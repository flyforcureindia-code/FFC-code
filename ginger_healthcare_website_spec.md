# Master Website Specification & Teardown: Medical Value Travel (MVT) Platform
**Reference Benchmark:** Live UI/UX, CSS, Animation, Chatbot & Page Architecture Audit of `ginger.healthcare` — Upgraded for High-Converting Oncology, Complex Care & International Patient Acquisition.

---

## 1. Design System & Exact Visual Tokens (CSS `:root`)

Use this exact design system for clinical authority + high-conversion warmth:

```css
:root {
  /* Brand Colors */
  --ginger: #F26522;        /* Primary CTA Orange */
  --ginger-light: #FF8A50;
  --ginger-dark: #D9531E;   /* Button hover */

  --navy: #0B2545;          /* Primary Dark Surface / Headings */
  --navy-light: #13315C;
  --navy-deep: #071A33;     /* Top Utility Bar & Deep Sections */

  --teal: #0EA5A0;          /* Secondary Clinical Accent */
  --teal-light: #14B8B3;
  --teal-dark: #0C918C;

  /* Functional & Trust Accents */
  --accent: #F59E0B;        /* Disclaimer / Warning Amber */
  --g-star-gold: #FBBC04;   /* Google Review Stars */
  --wa-green: #25D366;      /* WhatsApp CTA & FAB */
  --cream: #FFF8F0;         /* Warm Highlight Surface */

  /* Neutrals */
  --white: #FFFFFF;
  --gray-50: #F9FAFB;
  --gray-100: #F3F4F6;
  --gray-200: #E5E7EB;
  --gray-300: #D1D5DB;
  --gray-400: #9CA3AF;
  --gray-500: #6B7280;
  --gray-600: #4B5563;
  --gray-700: #374151;

  /* Typography */
  --font-display: 'Playfair Display', Georgia, serif; /* Weights: 500, 600, 700, 800 */
  --font-body: 'DM Sans', system-ui, -apple-system, sans-serif; /* Weights: 300-700, base 15px */
  --font-reviews: 'Roboto', Arial, Helvetica, sans-serif; /* Native Google Reviews card styling */

  /* Border Radii */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-2xl: 32px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(11, 37, 69, 0.06);
  --shadow-md: 0 4px 14px rgba(11, 37, 69, 0.08);
  --shadow-lg: 0 10px 30px rgba(11, 37, 69, 0.10);
  --shadow-xl: 0 20px 50px rgba(11, 37, 69, 0.14);
}
```

### Typography & Button Rules
* **Heading Highlight Trick:** Display headings (`h1`, `h2`) use `'Playfair Display'`. Wrap 1–2 emphasis words in `<em>` and style `em { font-style: normal; color: #F26522; }` so key phrases pop in upright brand orange.
* **Button Variants:**
  * `.btn`: `padding: 12px 28px; border-radius: 8px; font-weight: 600; font-size: 0.92rem; transition: all 0.25s;`
  * `.btn--primary`: `#F26522` bg, `#FFFFFF` text, `box-shadow: 0 2px 12px rgba(242, 101, 34, 0.3)` (hover: `#D9531E`, `translateY(-1px)`).
  * `.btn--teal`: `#0EA5A0` bg, `#FFFFFF` text, `box-shadow: 0 2px 12px rgba(14, 165, 160, 0.25)`.
  * `.btn--white`: `#FFFFFF` bg, `#0B2545` text.
  * `.btn--outline`: transparent bg, `#FFFFFF` text, `border: 2px solid rgba(255, 255, 255, 0.25)`.
  * `.btn--large`: `padding: 16px 36px; font-size: 1rem; border-radius: 12px;`.

---

## 2. Header & Homepage Section-by-Section Blueprint

### A. Global Header
1. **Top Utility Bar (`.topbar`):** `#071A33` bg, `32px–35px` height, `border-bottom: 1px solid rgba(255,255,255,0.06)`.
   * Left: Email link (`contact@yourdomain.com`) + `Chat with us` trigger.
   * Right: 5 social links (Facebook, Instagram, X, LinkedIn, YouTube).
2. **Sticky Glass Navbar (`#mainNav`):** `height: 72px`, `position: sticky; top: 0; z-index: 100`, `background: rgba(255,255,255,0.97)`, `backdrop-filter: blur(12px)`, `border-bottom: 1px solid #E5E7EB` (adds `--shadow-md` on scroll).
   * Left: Square rounded brand icon (`40px`, `border-radius: 10px`) + two-tone wordmark (Navy + Brand Orange).
   * Center (7 flat links): `Home` | `About Us` | `How We Help` | `Cost of Treatment` | `Reviews` | `Blog` | `Contact Us` *(Tip: Consider adding a visible `Cancer & BMT` or `Cost Calculator` dropdown/CTA if oncology is your core wedge)*.
   * Right: **Language Switcher Dropdown** (`EN ▾` → English, العربية, Français, Русский, Português).

### B. Homepage Sections (Top to Bottom)
1. **Hero Carousel (`min-height: 640px`):**
   * Full-bleed hospital/clinical photography with dark gradient scrims + subtle floating ambient glow orbs.
   * Eyebrow badge: *"Trusted by international patients from 80+ countries"*.
   * 3 auto-playing slides with animated progress bar (`#heroProgress`) & dot indicators:
     * *Slide 1 (Clinical Opinion):* "Advanced Medical Treatment in India" — Send reports & get a specialist opinion from an accredited hospital before committing.
     * *Slide 2 (Savings):* "Your Medical Team Is Ready. So Are Your Savings." — 60–80%+ lower than US/Europe.
     * *Slide 3 (Trust/Free Service):* Guided 1:1 from first enquiry to home; free for patients.
   * Dual CTAs: Primary Orange (`Talk to a Counsellor`) + Outline White (`How We Help`).
   * **4-Stat Bar:** Patients Helped | Partner Hospitals | Expert Doctors | Satisfaction Rate (`225+ Google reviews`).
2. **Proof Strip (5 Horizontal Trust Signals):**
   * JCI or NABH accredited hospitals | $0 counselling fee for patients | 1:1 coordinator start to finish | Multi-country patient track record | Reply by next morning India time.
3. **Destination Strip:** Flag/icon + *"Where we work today — Treatment in India (50+ accredited hospitals)"*.
4. **Featured Treatments Carousel (10 Ranked Cards `1–10`):**
   * Horizontal scroll track: `132px` image header, rank badge, specialty tag, title, 1-line summary, USD price range, and `View Treatment →`.
   * Bottom pill trigger: *"Looking for something specific? Search any treatment →"*.
5. **Doctors by Specialty Expandable Grid:**
   * Shows **9 specialties** initially in a 3-column grid; clicking `"View more specialties ↓"` expands smoothly to all **33 specialties**.
6. **Featured Hospitals Carousel:**
   * Mixes **Hospital Networks** (Apollo, Max, Fortis, Gleneagles Global, Medicover, Yashoda — showing network count + `Explore Network →`) and **Flagship Single Hospitals** (Artemis, Medanta — showing bed count, founding year, JCI/NABH/NABL badges, `View Hospital →`).
7. **Travelling From Your Country + Visa Guide Banner:**
   * Country cards (e.g., Sudan, Nigeria, Kenya, Ethiopia, Tanzania, Zimbabwe) linking to dedicated country visa/travel pages + `"See all countries we serve →"`.
   * Full-width banner: *"Medical Visa to India — the step-by-step guide"* (`Read the guide →`).
8. **How We Help (6-Step Horizontal Timeline):**
   * Alternating orange / teal / navy numbered circles:
     1. Share Your Reports
     2. Compare Treatment Plans
     3. Visa & Travel Assistance
     4. Hospital Care & Support
     5. Recover & Rest
     6. Ongoing Follow-Up
   * Centered `"Learn More →"` button.
9. **Why Patients Trust Us (4 Cards):**
   * Free patient counselling | One counsellor, start to finish | Accredited hospitals only | Medically reviewed content (`Read our editorial policy →`).
10. **Google-Style Patient Reviews Carousel:**
    * Header: `5.0 · Based on 225+ reviews` with Google `G` logo + `#FBBC04` stars.
    * Snap-scroll cards (`min-width: 340px; max-width: 380px`) with avatar/initials, country flag, relative timestamp, review quote, specialty & destination tags, and `"Read All Reviews →"`.
11. **FAQ Accordion:**
    * 6 common questions (first 2 pre-expanded with teal border highlight) + `"See all questions →"`.
12. **Health & Travel Insights Blog:**
    * 3-column article cards linking to deep guides + `"Browse All Articles →"`.
13. **Time-of-Day Aware Pre-Footer CTA Card:**
    * Dynamic IST clock banner (e.g., *"It's night in India — a counsellor replies first thing in the morning"* or *"Counsellors online now"*).
    * 5 real coordinator avatar thumbnails + `"5.0 from 225+ reviews"`.
    * 7-bullet *"What your counsellor arranges"* checklist + 4 trust pills (`Free service` | `JCI & NABH` | `Specialist-reviewed` | `No obligation`).
14. **Footer:**
    * Brand summary, 4 columns (`Top Hospitals`, `Top Specialties`, `Resources` incl. `Cost Calculator`, `Company`), 4 trust badges, legal entity CIN/registered office, and legal links (`Privacy Policy · Terms · Disclaimer · Editorial Policy`).

---

## 3. Animations, Search Modal & Chatbot Widget

### A. CSS Animations & Micro-Interactions
* **Hero:** Auto-sliding carousel with `#heroProgress` bar animation + ambient `orbFloat` glow keyframes.
* **Navbar:** `sticky` blur transition + `.scrolled` drop-shadow.
* **Card & Button Hovers:**
  * `.btn:hover` → `translateY(-1px)`
  * `.ftx-card:hover` → `translateY(-3px)` + stronger shadow
  * `.blog-card:hover` → `translateY(-4px)` + `#F26522` border
  * `.wa-fab:hover` → `scale(1.07)`
  * `.gs-fab:hover` → `rotate(-5deg) scale(1.04)`
* **Global Search FAB & Modal (Bottom-Left):**
  * `48×48px` orange rounded-square FAB with `gsPulse` halo.
  * Clicking opens a blurred backdrop + spring-animated modal (`gsModalOpen`) with 5 filter pills (`Specialties`, `Treatments`, `Hospitals`, `Doctors`, `Articles`), keyboard arrows (`↑↓ / ↵ / ESC`), backed by a unified JSON search index.

### B. Custom In-House Chatbot & Floating Widgets (Bottom-Right)
* **Stack:** Green WhatsApp FAB (`#25D366`, `52×52px`, `bottom: 80px`) above an orange `"Chat with us"` pill (`154×48px`, `bottom: 24px`). Both hide when the chat drawer opens.
* **Ginger's Trick (Know the Trade-Off):** On Ginger Healthcare, the WhatsApp FAB points to `#open-ginger-chat` (forcing users into their custom 6-step web intake modal rather than opening real WhatsApp).
  * **Recommended Upgrade:** Keep the custom 6-step web intake for `"Chat with us"`, **OR** let the green WhatsApp FAB open real `wa.me` pre-filled with the current page URL/calculator summary (connected to your `n8n` Arabic/English WhatsApp triage bot) so mobile users in Sudan/Africa never drop off!
* **Conversational Fill-in-the-Blank Intake (`380px` wide, `border-radius: 20px`):**
  * Header: `"On-duty counsellors"` + 5 smiling human coordinator photos + close button.
  * Progress Bar: `0 of 6`.
  * Step 1 UI: *"Please tell us a little about yourself to start chatting."* → inline Mad-Libs sentence:
    * `"Hello, I am [Title ▾] [your full name] from [your country ▾]"`
  * Subsequent steps capture contact/WhatsApp number, condition/treatment, and optional report upload—eliminating low-quality *"Hi"* spam.

---

## 4. Page Type A: Interactive Treatment Cost Calculator (`/cost-calculator/`)

Structure this as an overlapping white card with a **4-step horizontal progress stepper (`1 → 2 → 3 → 4`)** beneath a dark navy hero (`"Medical Tourism Cost Calculator"`):

### Step 1: Select Treatment
* Instant search input (`"e.g. Blood Cancer, BMT, CABG, Knee Replacement..."`).
* 8 clickable popular procedure pills for 1-click entry.

### Step 2: Clinical Package & Procedure Variants
* **Dark Navy Package Summary Card:** Shows `Approximate Hospital Package Cost` (`$X – $Y` vs. USA/UK price + `% savings`).
* **Stay Breakdown Pills:** `~Pre-procedure days` | `~Hospitalisation days` | `~Post-op stay` | `Total Stay & Hotel Nights Needed`.
* **Interactive Procedure Variant Selector:** Clickable radio-style cards that live-update cost & stay (e.g., for Blood Cancer: *Oral Targeted Therapy* vs. *Inpatient Chemotherapy* vs. *Autologous BMT* vs. *Allogeneic Sibling BMT* vs. *Haploidentical BMT* vs. *CAR-T Cell Therapy*).
* **Clinical Prep Lists:** Pre-admission investigations (`$1,000–$1,500+`), *Reports Required*, *Patient Information Needed*, and *Included in Hospital Package*.
* **CTAs:** Teal `"Calculate Approximate Total Expenses →"` + Secondary `"Talk to a Counselor"` (auto-passes chosen procedure).

### Step 3: Travel, Visa & Stay Configuration
* **Nationality / Origin Country:** Mapped automatically to Indian Medical Visa fees (e.g., Sudan paper visa, Kenya, Nigeria, etc.).
* **Number of Travelers:** `1–4` (Patient + 1–2 Medical Attendants).
* **Boarding Airport Autocomplete** + **Indian Destination City** (Delhi NCR, Mumbai, Chennai, Bengaluru, Hyderabad).
* **Tentative Travel Date & Auto-Calculated Return Date** + **Flight Class** (`Economy` / `Business`).
* **3 Hotel Category Cards:** *Economy Guest House (\$25/night)* | *Mid-Range Serviced Apt (\$40/night)* | *Premium Hotel (\$90/night)*.

### Step 4: Full Trip Budget Output (No Email Gate to View!)
* **Dark Navy Grand Total Banner:** Total approximate trip budget vs. treatment-alone cost in Western countries + 7 summary chips.
* **3 Clean Navy-Header Tables:**
  1. **Treatment Cost** (procedure range + pre-op workup).
  2. **Additional Expenses** (e-Visa/Paper Visa fees, estimated round-trip flights with external flight-check links, hotel/guest house nights, local meals/SIM/transport).
  3. **Grand Total** (Realistic all-in low-to-high budget range).
* **Mandatory Exclusions & Amber Disclaimer:** Explicitly flags items billed on actuals (targeted/immunotherapy drugs, HLA typing, unrelated donor registry fees, extra ICU days, complications).
* **Conversion Hook:** *"Get a Personalised Quote / Send This Full Estimate to WhatsApp"* — 1 click shares the entire breakdown + prompts report upload.

---

## 5. Page Type B: Multi-Level SEO Hub (`/treatments/...` & `/destinations/...`)

To rank on Google for *"Best cancer treatment in India"* AND *"Blood cancer treatment in India"*, mirror Ginger/Vaidam's **3-layer interlinked page architecture**:

### URL Silo Map
* **Parent Hub:** `/treatments/cancer-treatment-in-india` (*"Best Cancer Treatment in India"*)
  * **Main Disease Conversion Page:** `/destinations/india/hematology/blood-cancer-treatment/`
  * **Editorial Deep-Dive Page ("All About"):** `/treatments/blood-cancer-treatment/`
  * **Interactive Cost Breakdown Page:** `/destinations/india/cost/blood-cancer-treatment/`
  * **Nested Child/Grandchild Pages:**
    * `/destinations/india/hematology/leukemia-treatment/`
    * `/destinations/india/hematology/lymphoma-treatment/`
    * `/destinations/india/hematology/multiple-myeloma-treatment/`
    * `/destinations/india/hematology/bone-marrow-transplant/`
    * `/destinations/india/hematology/car-t-cell-therapy/`

### Required Modules on Every Disease Conversion Page
1. **Sticky Sub-Header Bar (below main nav):** Breadcrumb + Price Range (`$3,000 – $20,000+` / BMT tiers) + Orange `See full costs →` CTA.
2. **Dark Navy Hero:** 3 trust badges, H1 (`Blood Cancer Treatment in India — Best Doctors, Hospitals & Cost`), 3 jump/action buttons (`Doctors ↓` | `Hospitals ↓` | `Cost →`), and right-side `"All About [Disease]"` guide card.
3. **Interactive Treatment Modality Selector (on Cost Sub-Page):**
   * Clickable tabs/buttons (e.g., *Oral Targeted Therapy* | *Inpatient Chemotherapy* | *Immunochemotherapy* | *Autologous SCT* | *Allogeneic SCT* | *CAR T-Cell Therapy*) updating the live price range card + green WhatsApp `"Send your reports for an exact quote"` button + embedded enquiry form.
4. **Filterable Specialist Doctors Section:**
   * City filter pills (`All Cities`, `Delhi NCR`, `Mumbai`, `Bengaluru`, `Chennai`, `Hyderabad`).
   * Doctor cards: Photo, qualifications, hospital link, years of experience, relevant specialty bio snippet, `View Profile` / `Consult Online`.
5. **Filterable Accredited Hospitals Section:**
   * City filter pills + cards showing bed count, Est. year, rating, JCI/NABH badges, `View Hospital →`.
6. **Pricing Block + Amber Disclaimer + Schema-Marked FAQs.**
7. **2-Column FAQ + Sticky Dark Navy Conversion Box (`.faq-aside`):**
   * Left: 5 expandable disease FAQs.
   * Right (Sticky): *"Still have questions?"* card with Orange `Chat with your counsellor — free` + White `Calculate Treatment Cost`.

---

## 6. Critical Fixes: Live Bugs We Caught on Ginger Healthcare *(Never Copy These)*

1. **Global Search Index Failure on Calculator Routes:** On `/cost-calculator/?t=cabg`, the search modal froze on `"Loading search index..."`. Ensure `/api/search-index` loads cleanly across every route.
2. **Active Filter Pill Contrast Bug:** Selecting a city pill (e.g., `Delhi NCR (23)`) turned the pill background dark navy (`#0B2545`) while leaving text dark/unreadable. Always pair `#0B2545` active state with `#FFFFFF` text.
3. **Broken 404 Images & Empty Blog Thumbnails:** Audit all image URLs and ensure real clinical/editorial thumbnails on every blog card.
4. **Country Flag Emojis Break on Windows Chrome:** Unicode flag emojis render as plain text (`ZW`, `NG`, `KE`) on Windows desktop. **Always use SVG flag icons.**
5. **Over-Aggressive Scroll-Reveal Opacity:** Do not hide doctor/hospital cards at low opacity until scrolled completely past threshold—keep cards crisp immediately on enter.
6. **Hero Copy Bugs:** Proofread stats lines (Ginger has a duplicated `"220+ Google Reviews 225+ Google reviews"` string) and spacing around hyphens in H1s.

---

## 7. Strategic Blueprint: What You Are Missing, What Giants Miss & What Will Boom

### A. What Your Initial 2-Page Scope Was Missing
1. **3 Essential Supporting Page Types (40%+ of High-Intent Search Volume):**
   * **Individual Doctor Profile Pages** (`/doctors/dr-name`)
   * **Hospital Comparison Pages** (`/hospitals/hospital-name`)
   * **Country Corridor Pages** (`/medical-visa-india-from-sudan`) — covering Paper Medical Visas (Sudan isn't on e-Visa), Port Sudan transit routes, Yellow Fever vaccination, and 14-day FRRO registration/e-FRRO extensions.
2. **Cross-Border Payment & Forex Guide:** Explain legal SWIFT wiring via diaspora relatives and Indian Customs cash declarations (`>$5,000 USD` cash / `>$10,000` cash + traveler's cheques) right on country pages.
3. **2–3 Month Sterile Isolation Housing Showcase:** Blood cancer / BMT patients stay **60–90 days**; showcasing clean, halal/Arabic-friendly apartments near the hospital dramatically increases conversions.
4. **Non-Clinical Facilitator & DPDPA Privacy Disclaimers:** Explicit privacy assurance under every report upload form.
5. **End-to-End UTM-to-WhatsApp Attribution:** Pre-fill every WhatsApp message with page slug + calculator parameters (`[REF: BMT-Calc-Sudan]`).

### B. What ALL Giants Are Missing *(Your Unfair Advantage)*
1. **<2-Minute Native-Dialect WhatsApp Triage (via `n8n` + WhatsApp Cloud API):** Beats slow call-center callbacks from Vaidam/Ginger.
2. **True Door-to-Door Trip Budgeting:** Counting 60–90 days of stay, attendant visas, HLA typing, and targeted drugs upfront avoids mid-treatment financial collapse.
3. **Home-Country Lab/Clinic Pre-Verification:** Partnering with clinics/labs in Port Sudan, Cairo, and Nairobi to validate biopsies/scans before patients buy flights.
4. **"Share Verified Estimate With Family Abroad" Link:** Built specifically for diaspora relatives (Gulf/EU/US) who fund treatments.
5. **Local Doctor Co-Management Loop:** Returning the stabilized patient back to the referring home-country physician for routine post-op monitoring via tele-oncology.

### C. What Could Potentially Boom (2026–2028)
1. **AI Report-to-Dossier Scanner:** Upload blurry Arabic/English biopsy/blood test photos → instant structured English clinical summary + cost tier (reviewed by clinicians).
2. **India CAR-T Cell Therapy & Precision Oncology Inbound Wave:** Massive price arbitrage vs. $400k+ Western CAR-T.
3. **Dialect-First Vertical Video (TikTok / Facebook Reels):** 45-second Sudanese/Arabic explainers with Indian hematologists & recovered patients.
4. **Tele-Pathology & Post-Return Follow-Up Subscriptions.**

### D. Top 7 Lead Generators Used by the Giants
1. **"Free Second Opinion from Top Specialists"** *(3x–4x higher conversion than "Book Appointment")*
2. **"No-Email-Needed" Interactive Cost Calculator → WhatsApp PDF Breakdown**
3. **Programmatic SEO Comparison Matrices** (`[Disease] Cost in India` + `[City]` + `[Language]`)
4. **Public Doctor Q&A Content Hubs** *(ClinicSpots model)*
5. **Humanized Sticky Coordinator Widgets** *(real face + spoken languages)*
6. **"Get Your Medical Visa Invitation Letter in 24–48 Hours" Lead Magnet**
7. **Abroad OPD Camps & B2B Insurer/Clinic Referral Channels** *(HBG / Apollo model)*
