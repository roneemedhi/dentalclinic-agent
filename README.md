# Dental Clinic FrontDesk Agent

A FrontDesk AI agent demo for dental clinics. It qualifies treatment enquiries, answers fee and timing FAQs, and books confirmed consultations.

🚀 **Live Interactive Demo:** [Launch App](https://dentalclinic.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Dental Clinic FrontDesk Agent demo with treatment enquiry and consultation booking flow](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Overview

A FrontDesk AI agent demo for dental clinics. It qualifies treatment enquiries, answers fee and timing FAQs, and books confirmed consultations.

## Who it is for

Premium dental, implant and aligner clinics that lose enquiries when replies are slow.

## Key Capabilities

- Qualifies treatment enquiries before a consultation is booked
- Answers fee and timing FAQs
- Books confirmed consultations in the demo flow
- Simulated demo, enquiry-only, with no live messaging. Bookings and enquiries save to browser localStorage only, with JSON and CSV export from the demo inbox

## Status and notes

A 30-day pilot is listed at ₹14,999, then ₹19,999 a month, enquiry only while payments are paused, so do not pay yet. Enquire via [productbyronee.me](https://productbyronee.me). This is a simulated demo, not a live messaging service.

## Tech Stack

Static HTML, CSS and JavaScript, deployed as Cloudflare Workers static assets (`wrangler.jsonc`). No build step.

## Quickstart

```bash
git clone https://github.com/roneemedhi/dentalclinic-agent.git
cd dentalclinic-agent
npm run serve
```

Then open http://localhost:8811. Tests: `npm test`.

## Contributing

Issues and pull requests are welcome. Keep changes focused, and never commit secrets or personal information.

## Licence

All rights reserved.
