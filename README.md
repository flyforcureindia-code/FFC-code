# FlyForCure: 4 lead-generation website designs

Static HTML/CSS/JS prototypes built from `ginger_healthcare_website_spec.md`. They have no build step and no dependencies. Open `index.html` to compare the four designs.

| Design | Folder | Lead strategy | Best traffic source |
|---|---|---|---|
| 1. Clinical Authority | `design-1-clinical-authority/` | Full homepage with an opinion form in the hero | Organic / brand |
| 2. Free Second Opinion | `design-2-second-opinion/` | Blood cancer & BMT conversion page, 3-step opinion form | Google Ads, oncology keywords |
| 3. Cost Calculator | `design-3-cost-calculator/` | 4-step calculator, no email gate, estimate sent to WhatsApp | Price shoppers, retargeting |
| 4. WhatsApp Corridor | `design-4-whatsapp-corridor/` | Sudan page in EN/AR (RTL), visa-letter lead magnet | Facebook/TikTok, diaspora |

## Shared lead capture (`shared/`)

- `base.css`: design tokens from spec §1, buttons, forms, chat drawer, search modal, review cards.
- `data.js`: treatments, procedure types and prices, countries, hospitals, doctors, reviews, FAQs. **All figures and doctor names are placeholders.**
- `ffc.js`:
  - 6-step chat intake that starts with a fill-in-the-blank sentence (spec §3.B).
  - WhatsApp links pre-filled with the page, a `[REF: design-source-campaign]` tag and UTM data (spec §7.A.5).
  - Search modal with filters and keyboard controls (spec §3.A).
  - Counsellor online/offline status based on India time (IST).
  - Cost engine and FAQ schema markup.

## Before going live

Set these values before any page loads `ffc.js`, or edit `CONFIG` inside `ffc.js`:

```html
<script>
  window.FFC_CONFIG = {
    whatsappNumber: '91XXXXXXXXXX',                   // WhatsApp Business number
    email: 'care@yourdomain.com',
    leadEndpoint: 'https://your-n8n/webhook/leads'    // receives multipart: lead (JSON) + reports (files)
  };
</script>
```

- When `leadEndpoint` is empty, leads are saved only to the browser's `localStorage['ffc_leads']`. This is for demos only.
- Replace the placeholder prices, hospital details, doctors and reviews with verified data.
- Have a native speaker review the Arabic copy in Design 4.
- Fill in the legal entity, CIN and registered office in the footers.
