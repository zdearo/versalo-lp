# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro with React. The implementation must support free public hosting and the mobile performance target. The hosting provider remains open.

## Users

Shopify store owners who want to offer their storefront in multiple languages. They need to understand what Versalo translates, how much the Starter plan costs, and how to sign up.

## Product Purpose

Versalo translates Shopify stores into 30 languages in one click. The landing page lets a merchant evaluate that offer and sign up for Starter. A successful signup counts as one lead.

## Positioning

The core promise combines Shopify store translation, 30 languages, and a single action. Preserve the exact English headline “Sell in 30 languages by Friday” without adding a delivery guarantee.

## Languages

English is the default at the site root. The header links to Brazilian Portuguese, Spanish and French at `pt/`, `es/` and `fr/`. Each storefront example starts in the current language. Its controls change only the sample listing. The benefit illustrations deliberately show multilingual examples.

## Operating Context

Merchants can review the offer and complete signup on a single web page, including on a phone with a 390 CSS pixel viewport. The page must fit without horizontal scrolling.

## Capabilities and Constraints

- Starter costs $19/month.
- Signup requires a name and a valid email address. Give field-specific feedback and confirm success without a page reload.
- Track successful signups with the `generate_lead` event and the plan identifier `starter`. [AGENTS.md](AGENTS.md) specifies the exact call and acceptance checks.
- Publish the source publicly and host the page free of charge. The deployed page must score at least 90 for mobile Performance in PageSpeed Insights.
- Open decision — whether and where to store leads. The analytics event contains no contact details. Do not promise account creation, follow-up emails, or data retention without a confirmed workflow.

## Evidence on Hand

The supplied brief establishes the product claim, headline, plan, price, and signup behavior. No language list, customer endorsements, performance studies, brand assets, or Shopify partnership claims were supplied. Use only supported claims in benefit copy and metadata.
