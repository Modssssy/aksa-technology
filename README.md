# AKSA Technology website

Static HTML/CSS/JavaScript website with a Vercel serverless enquiry endpoint.

## Private online enquiry — setup required

The form now accepts **anonymous enquiries**: name, company, email and phone are optional. Visitors must provide their project description, service and quantity. The message is emailed privately to AKSA's inbox. It is **not stored in a website database** and does not create a public GitHub issue.

Before enquiries can be delivered:

1. Create a Resend account at https://resend.com and obtain an API key with **Sending** access.
2. Verify a domain you control in Resend, and choose a sender address on that domain, e.g. `enquiries@yourdomain.com`. In test mode, Resend may only allow messages to your own verified address.
3. In Vercel, select **AKSA Technology → Settings → Environment Variables**. Add all three variables for **Production**:
   - `RESEND_API_KEY` — the secret API key; do not put it in HTML, GitHub or a public chat.
   - `ENQUIRY_TO_EMAIL` — your private receiving email address.
   - `ENQUIRY_FROM_EMAIL` — a sender address on your verified domain.
4. Redeploy the latest commit from Vercel after saving environment variables.
5. Open the site, send a test enquiry with a real project description, and verify delivery in your inbox and spam folder.

Without these settings, the site **will not claim that the message was delivered**: it displays an explicit unavailable error and preserves the visitor's entered message.

## Technical notes

- Form frontend: `index.html` → `POST /api/enquiry`.
- Serverless function: `api/enquiry.js`, using Resend's HTTPS email API (no npm dependencies).
- Fields have validation, anti-bot honeypot and a basic same-origin check. Additional abuse protection / rate limiting is recommended via Vercel Firewall or CAPTCHA for high-traffic deployment.
- Anonymous means **no identifying fields are required**, not that visitors are guaranteed untraceable. Vercel and Resend may process connection/log metadata.
- Messages are transmitted to Vercel and Resend to deliver the email. No publicly accessible inbox is created.
- To reply to a visitor, they must provide an email or phone number. Anonymous enquiries without contact details cannot receive replies.
- No sensitive manufacturing plans or confidential material should be submitted unless you have agreed on secure handling.

## Deployment

Vercel project should have framework preset **Other**, with the repository root as the root directory. The `index.html` file is the homepage and the `api/` directory contains the Node.js serverless endpoint.

## Photo disclosure

The photos in `assets/` are illustrative machining imagery, not verified images of actual AKSA equipment.
