# Dental Clinic FrontDesk Agent

Qualifies treatment enquiries, answers fee and timing FAQs, and books confirmed consultations before competitors reply.

🚀 **Live Interactive Demo:** [Launch App](https://dentalclinic.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

- Proposed repo: `roneemedhi/dentalclinic-agent` (not created yet)
- Buyer: Premium dental, implant and aligner clinics
- Pricing: ₹14,999 / 30-day pilot, then ₹19,999/mo
- Kill criteria: Kill if 30 clinic-owner conversations yield fewer than 2 paid pilots, or booked-consult show rate stays under 40% over 50 bookings.
- Status: local simulated demo, enquiry-only, no payments, no live messaging, no hardcoded password. Bookings and enquiries save to browser localStorage only; admin inbox exports JSON and CSV.

## Run locally
`npm run serve` then open http://localhost:8811

## Test
`npm test`

## Publish (only after Ronee approval)
Create public repo `roneemedhi/dentalclinic-agent`, push this folder, deploy Cloudflare Workers static assets with the included `wrangler.jsonc` (custom domain `dentalclinic.productbyronee.me`, workers_dev true), verify title, footer, demo, booking and `/health.json` in a fresh tab. Note Cloudflare Pages soft project limit, Workers route preferred.

© Ronee Medhi · [productbyronee.me](https://productbyronee.me) · [LinkedIn](https://www.linkedin.com/in/roneemedhi)
