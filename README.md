# AKSA Technology — CNC & Machining Enquiries

The website includes CNC machine photography, capability cards, and a simple **part + drawing** form.

## Where will enquiries arrive?

In the **email inbox you choose** in Vercel, using the environment variable `ENQUIRY_TO_EMAIL`.

Visitors fill in only:
1. **What part / machining work do you need?**
2. **Attach drawing** (one PDF, JPG, PNG, DXF, DWG, STEP or STP; up to 2 MiB).

They then press **Send Part & Drawing**. The serverless function `api/enquiry.js` emails the written description and drawing as an attachment. Visitors are not asked for a name, email or phone number. There is no public database or inbox. Note that with an anonymous form you cannot reply to the visitor.

### One-time setup in Vercel (required before anything can arrive)

1. Choose your **private receiving email address**. This is where you will see enquiries in your normal inbox.
2. Register with an email-delivery service such as [Resend](https://resend.com), verify a domain you control, and obtain an API key. A verified sender address on that domain is required.
3. Open Vercel → **AKSA Technology** → **Settings → Environment Variables** and add:
   - `ENQUIRY_TO_EMAIL`: your receiving inbox address
   - `ENQUIRY_FROM_EMAIL`: verified sending address from your domain
   - `RESEND_API_KEY`: private email API key (never paste it into GitHub or a public chat)
4. Apply the variables to **Production** and **Redeploy**.
5. Send a test part description and a small drawing. Check the receiving inbox and spam folder.

**Until these variables are configured, sending will fail with a clear error.** The website must not say the message was delivered unless the email provider accepts it.

### Security and limits

- The drawing file is transferred privately from visitor to Vercel, then to Resend as an email attachment.
- There is no database storage. Vercel, Resend and the receiving email provider may retain technical logs, metadata or emailed content.
- Maximum file size: 2 MiB, to stay under Vercel's request limits. Files larger than this should use a separate secure upload service.
- Basic validation and a honeypot are included, but public forms should also use anti-spam/rate-limiting protection at the hosting level.
- Confidential engineering drawings should only be submitted after you have an appropriate security and confidentiality agreement.
- Uploaded files should still be treated as untrusted attachments and scanned before opening.

## Deployment

The GitHub repository contains `index.html` (homepage), `api/enquiry.js` (Vercel function), and `vercel.json`. Vercel should use **Framework: Other** and the root of the repository.

Machine photos in `assets/` are illustrative and do not represent verified company equipment.
