# GrowthBridge Marketing & Technology Solutions Starter Site

A complete static brochure website starter for **GrowthBridge Marketing & Technology Solutions**, built with plain HTML, CSS, and JavaScript.

## Project summary

This repository includes a responsive, multi-page brochure site designed around a clean, modern, professional, and data-driven brand image. It reflects the provided business context:

- Founded in 2021
- Digital-first marketing and technology services firm
- Serves startups, ecommerce brands, SaaS companies, and regional service businesses
- Highlights performance marketing, analytics/reporting dashboards, content marketing, CRM integrations, technical consulting, and engineering-built automation
- Prioritizes visibility, trust, and lead generation with a strong primary contact CTA

The build also incorporates the prior handoff context that a Google Sheet content/package exists with draft copy, sitemap, service descriptions, SEO metadata, contact field recommendations, and brand direction. This starter site translates that context into a practical front-end implementation.

## File structure

- `index.html` – Homepage with hero, service overview, audience positioning, and primary CTA
- `about.html` – Company story, approach, and audience fit
- `services.html` – Detailed service cards and engagement framing
- `contact.html` – Trust-building contact page with accessible form
- `styles.css` – Shared responsive styling across all pages
- `script.js` – Mobile navigation and contact-form validation/submission logic
- `README.md` – Setup, customization, and configuration documentation

## Run locally

Because this is a plain static site, you can run it in any of the following ways:

### Option 1: Open directly
Open `index.html` in a browser.

### Option 2: Use a lightweight local server
If you have Python installed:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Contact form behavior

The contact form is built to work in a **static-site-friendly** way.

### Current starter behavior
- Client-side validation runs before submission
- Success and error states are displayed on the page
- The form is prewired for **Formspree**
- If Formspree is not configured yet, the JavaScript falls back to opening the user's email client via `mailto:`

### Configure Formspree
1. Create a form at [https://formspree.io/](https://formspree.io/)
2. Copy your endpoint, for example:

```text
https://formspree.io/f/abcde123
```

3. Replace the placeholder `action` in `contact.html`:

```html
<form id="contact-form" action="https://formspree.io/f/your-form-id" method="POST" data-formspree="true" novalidate>
```

with your real endpoint:

```html
<form id="contact-form" action="https://formspree.io/f/abcde123" method="POST" data-formspree="true" novalidate>
```

4. Replace placeholder email addresses such as `hello@example.com` in:
- `index.html`
- `about.html`
- `services.html`
- `contact.html`
- `script.js`

## Customization checklist

Before production launch, update:

- Business email address
- Footer contact details
- Copyright year if desired
- Any final approved copy from the Google Sheet content package
- Brand colors, typography, and logo assets if available
- Analytics scripts, privacy policy, and legal pages if required

## Engineering notes

- Semantic HTML landmarks are used across pages
- Shared header and footer patterns provide consistency
- Layout is responsive for desktop, tablet, and mobile screens
- Form fields include labels and inline error handling
- JavaScript is kept framework-free and intentionally maintainable
- CSS uses reusable utility-like patterns and design tokens via custom properties

## Suggested next steps

- Connect the final approved copy from the source spreadsheet
- Add a real logo and brand asset set
- Publish with GitHub Pages, Netlify, Vercel, or another static host
- Replace placeholder contact details with real business information
- Add analytics and conversion tracking once deployment is chosen
