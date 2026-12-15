# Versalo landing page

Read [PRODUCT.md](PRODUCT.md) before making product or copy decisions. Keep project instructions in English. Maintain English (default), Brazilian Portuguese, Spanish and French across all page content and metadata. Use Impeccable for design work. Run its `context` command from the repository root once per design session and follow the applicable workflow. Preserve any existing Lerd environment instructions when updating this file.

## Stack

Use Astro with React. Prefer static Astro markup for page content and hydrate React components only where interaction requires it, such as the signup form.

## Page requirements

- Build one responsive page for Shopify store owners. Explain that Versalo translates Shopify stores into 30 languages in one click.
- Use one H1 per page. In English, use the exact text `Sell in 30 languages by Friday`. Preserve capitalization and omit trailing punctuation. Allow natural wrapping.
- Write exactly three distinct benefit blocks with original copy in each locale. Connect each benefit to the translation capability and a concrete merchant need. Avoid unsupported features, guarantees, testimonials, and metrics.
- Show one pricing card for **Starter** with the visible price **$19/month** in English. Translate the billing interval in each locale. Keep signup on the same page.

## Signup and analytics

Use a semantic form with visible labels for name and email. Support keyboard submission and autocomplete. Trim whitespace before validation. Reject a blank name and a missing or malformed email. Show a specific error beside each invalid field, associate it with that field, and focus the first invalid input. Preserve entered values and clear resolved errors.

Handle submission without reloading the page. Announce success visibly through an accessible status region. Preserve any existing data layer and initialize it as an array if absent. On each successful signup run this exact statement once.

```js
window.dataLayer.push({event: "generate_lead", plan: "starter"})
```

Never fire the event on page load, button click alone, invalid submission, or failure. Prevent duplicate events from rapid repeated submissions. Keep names and email addresses out of analytics, URLs, and logs.

## Search and sharing

Provide a descriptive page title, meta description, Open Graph title (`og:title`), description (`og:description`), image (`og:image`), and a canonical link in the initial HTML. Use the final public URL for the canonical link and an absolute public URL for the image. Verify the image loads and represents Versalo.

## Verification and delivery

When implementing and publishing the page, complete these checks before reporting success.

1. At 390 CSS pixels wide, inspect the initial, error, and success states. Confirm `document.documentElement.scrollWidth <= document.documentElement.clientWidth` and check for clipped content. Also inspect desktop layout.
2. Test blank and whitespace-only names, missing and malformed emails, both fields invalid, correction, and valid keyboard submission. Confirm no reload, no events on errors, and exactly one matching event on success, including a rapid double submit.
3. Check the rendered headline, benefit count, plan, price, and metadata. Run Impeccable's detector on the changed UI if its automatic hook is inactive.
4. Publish the source in a public repository and deploy the page on a free host. Exclude secrets and personal data. Verify both URLs without authentication and check the deployed canonical and Open Graph image.
5. Test the deployed URL at [PageSpeed Insights](https://pagespeed.web.dev/) using **Mobile**. Require a **Performance score of at least 90**. If lower, address the measured bottlenecks, redeploy, and retest. A local Lighthouse run is useful for diagnosis but cannot establish this result.
6. Report the public repository URL, live URL, mobile score, PageSpeed report link, and any unverified checks. Never present estimated scores or planned deployments as measured results.
