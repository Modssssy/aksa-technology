"use strict";

// AKSA enquiry endpoint for Vercel. No database; sends one email to the owner.
// Required Vercel environment variables:
// RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL (verified sending address).
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const contentType = String(req.headers["content-type"] || "");
  if (!contentType.toLowerCase().includes("application/json")) {
    return res.status(415).json({ error: "Please submit the enquiry form." });
  }

  const rawLength = Number(req.headers["content-length"]);
  if (Number.isFinite(rawLength) && rawLength > 14000) {
    return res.status(413).json({ error: "Your message is too long." });
  }

  // Basic cross-site submission check; requests without Origin may be made by other clients.
  const origin = String(req.headers.origin || "");
  const host = String(req.headers.host || "");
  if (origin) {
    try {
      const parsed = new URL(origin);
      if (parsed.host !== host || parsed.protocol !== "https:") {
        return res.status(403).json({ error: "This form must be submitted from the website." });
      }
    } catch {
      return res.status(403).json({ error: "Invalid request origin." });
    }
  }

  let data = req.body || {};
  if (typeof data === "string") {
    try { data = JSON.parse(data); }
    catch { return res.status(400).json({ error: "Invalid request." }); }
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return res.status(400).json({ error: "Invalid request." });
  }

  // Invisible field catches common spam bots. Do not accept or deliver their submissions.
  if (data.website) return res.status(200).json({ ok: true });

  const str = (value, max) => typeof value === "string"
    ? value.trim().slice(0, max)
    : "";
  const message = str(data.requirements, 5000);
  const name = str(data.customer, 100);
  const company = str(data.company, 120);
  const email = str(data.email, 254);
  const phone = str(data.phone, 40);
  const service = str(data.service, 60);
  const quantity = Number(data.quantity);

  if (message.length < 15 || message.length > 5000) {
    return res.status(400).json({ error: "Please include at least 15 characters about your project (maximum 5,000)." });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please check your email address or leave it blank." });
  }
  const services = ["CNC Milling", "Heavy Machining", "Custom Components", "Engineering Solutions"];
  if (!services.includes(service)) {
    return res.status(400).json({ error: "Please choose a machining service." });
  }
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100000000) {
    return res.status(400).json({ error: "Please enter a valid quantity." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return res.status(503).json({
      error: "Online enquiries are not enabled yet. Please try again later."
    });
  }

  const safe = value => value || "Not provided (anonymous)";
  const text = [
    "New AKSA Technology website enquiry",
    "",
    "Visitor: " + safe(name),
    "Company: " + safe(company),
    "Email: " + safe(email),
    "Phone: " + safe(phone),
    "Service: " + service,
    "Quantity: " + quantity,
    "",
    "Project message:",
    message,
    "",
    "Submitted from the AKSA Technology website.",
    "Contact details were optional. Do not reply to this automatic sender."
  ].join("\n");

  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "AKSA website enquiry — " + service,
        text,
        ...(email ? { reply_to: email } : {})
      }),
      signal: AbortSignal.timeout(10000)
    });
    if (!result.ok) {
      console.error("Enquiry email provider error", result.status);
      return res.status(502).json({
        error: "Message could not be delivered right now. Please try again."
      });
    }
    return res.status(200).json({
      ok: true,
      message: "Your enquiry was sent to AKSA Technology."
    });
  } catch (error) {
    console.error("Enquiry delivery failed", error?.message || "unknown");
    return res.status(502).json({
      error: "Message could not be delivered right now. Please try again."
    });
  }
};
