# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners and managers of small and medium businesses in Malaysia, in any industry, who sell through chat apps. Many enquiries arrive on WhatsApp, Messenger and Instagram, often after hours, and the team cannot reply fast enough or keep following up. They read in English, Chinese or Bahasa Melayu (all three are supported; the URL sets the language and English is the fallback).

They meet Wave AI on its landing page while deciding whether to try an AI sales system. Their job on the page is to understand what it does differently from an ordinary chatbot, judge whether it fits their business and budget, and book a short Zoom demo.

## Product Purpose

Wave AI is an AI sales system for businesses: not only a customer-service chatbot, but an AI that sells. It has two parts:

- **AI front-line salesperson**: replies within 30 seconds, 24/7; works out what the customer needs; handles objections; follows up automatically on days 1, 3, 5 and 7; and pushes for the sale or a booking.
- **AI back-office manager**: reviews chat history, finds where and why leads were lost, and produces reports.

Success for the landing page is a booked Zoom demo.

## Positioning

Wave AI frames chatbots as a four-level ladder and sells the top two levels:

1. Traditional bot: fixed menus and keywords.
2. Basic AI Q&A: answers questions, then stops.
3. AI salesperson: proactive follow-up, objection handling, closing or booking.
4. AI sales manager: reviews conversations, explains lost leads, reports.

Most chatbots stop at level 1 or 2; Wave AI works at levels 3 and 4. The core line: "AI customer service answers when someone asks; an AI sales team keeps pushing until the deal closes."

## Operating Context

- Channels: WhatsApp (including the WhatsApp Business API), Messenger and Instagram.
- Setup material the client's customers provide: real past sales chats (to learn their best salespeople's wording), product PDF brochures, the company website, and refund / after-sales SOPs.
- Demo booking: the AI sends a Calendly link in chat; the prospect picks a time and receives a Zoom invite with no manual scheduling.
- Chat style of the AI: short messages sent one at a time like a person typing, never a wall of text; professional, warm and guiding (sales-consultant tone); light emoji such as 🚀 📅 👋; offers a benefit, case or limited-time offer when the customer hesitates.

## Capabilities and Constraints

- Plans (reference prices from the client, final quote confirmed by their team):
  - DIY (自助版): about RM 500 / month; basic AI salesperson, a credit allowance, self-service setup.
  - Guided Launch (指导启动版): about RM 6,000 / year; one-to-one expert setup, testing and tuning, team training.
  - Enterprise (企业定制版): quote on request; multi-department collaboration, complex workflows, deep CRM integration.
- Standard answers the client wants used:
  - AI does not replace the sales team; it handles screening, follow-up and questions so people focus on high-intent customers and complex negotiation.
  - The AI's tone is natural and warm; it sends short split messages and follows context.
  - It connects to existing WhatsApp via the WhatsApp Business API and other major platforms.
  - The AI assistant can reply to customers in Bahasa Melayu as well as English and Chinese (owner confirmed). Nothing says the dashboard or other interfaces are in Malay.
- The site is in English, 中文 and Bahasa Melayu. Language switching is a low-key control: footer links, the phone menu, and a small disclosure in the desktop and guide headers. It always keeps the current page.
- Undecided:
  - Calendly link: "Book a demo" falls back to the client's Telegram Agent until it arrives.
  - Domain: an existing company subdomain (e.g. ai.<company>.com) or a new domain.

## Brand Commitments

- Name: **Wave AI** (confirmed). It was briefly renamed "Wave Mind" and reverted; do not rename again without the client's say-so. The new logo's letters are "WM" but the name stays Wave AI (confirmed 2026-11-01).
- This is a client project. The developer builds the site; the client owns product facts, claims, pricing and final copy.
- Logo: the client's "WM" mark (two black strokes and a violet-gradient rising arrow), supplied only as a screenshot and redrawn as SVG in `components/site/mark.tsx`, `app/icon.svg` and `brand/`. If the client sends the source file, it replaces the redraw.
- Colours follow the new logo (2026-11-01): violet-tinted near-black ink `#16131f` and one violet `#7a2ff7` for buttons, selected states and the headline accent; `#b794ff` only for small accents on dark panels; the final CTA uses the logo-arrow gradient (`#8b2cff` → `#3f17cc`). Neutrals carry a faint violet tint. This replaces the client's original navy-plus-green brief; no green remains (the "booked" state is white on dark).
- Visual brief from the client that still binds: minimalist, generous whitespace, clear typography; the first screen states the pain and the solution directly. References named by the client: ABC Sales AI, Intercom, ManyChat.
- Page structure requested by the client: hero, pain points, how it works (Level 1–4), features & benefits, social proof, pricing, final CTA.

## Evidence on Hand

- Claims supplied by the client but **not yet backed by customer data**: 85% lead-diagnosis accuracy, 80% less manual work, 2× bookings for an aesthetics clinic. Treat them as unverified claims, not proven results; do not present them as real customer outcomes until the client supplies the data.
- Promised by the client, not yet received: a 30–60 s product demo recording (customer's WhatsApp on one side, the AI replying and reading intent on the other), a screenshot of the AI manager's dashboard, and the aesthetics-clinic case study.
- No testimonials, customer logos or named customers exist yet. Do not invent any.

## Product Principles

1. **Sell the difference, not the chatbot.** Every surface should make the jump from level 1–2 to level 3–4 obvious.
2. **Show the conversation.** The product is a chat; real-feeling message flows prove it better than adjectives.
3. **Claims need proof.** Numbers and cases appear as proven only with the client's evidence; until then, keep them out or clearly mark them.
4. **One action.** Booking a Zoom demo is the goal; everything else supports it.
5. **Three languages, one product.** English, Chinese and Malay are equal; none is a translation afterthought. Malay copy is plain Malaysian Bahasa Melayu and keeps common English terms (WhatsApp, chatbot, AI, demo, lead, CRM).
