"use strict";

/**
 * Private AKSA Technology part-and-drawing enquiry for Vercel.
 * Email setup: RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL.
 * Sends to owner's private mailbox; no database or public listings.
 */
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({error: "Method not allowed."});
  }
  if (!String(req.headers["content-type"] || "").toLowerCase().includes("application/json")) {
    return res.status(415).json({error: "Invalid form submission."});
  }
  // Vercel imposes request body limits; keep drawing smaller than 2 MiB.
  const rawLength = Number(req.headers["content-length"]);
  if (Number.isFinite(rawLength) && rawLength > 3_200_000) {
    return res.status(413).json({error: "The drawing is too large. Maximum 2 MB."});
  }
  const origin = String(req.headers.origin || "");
  const host = String(req.headers.host || "");
  if (origin) {
    try {
      const url = new URL(origin);
      if (url.host !== host || !["https:", "http:"].includes(url.protocol)) {
        return res.status(403).json({error: "Invalid website origin."});
      }
    } catch {
      return res.status(403).json({error: "Invalid website origin."});
    }
  }
  let data = req.body;
  if (typeof data === "string") {
    try { data = JSON.parse(data); }
    catch { return res.status(400).json({error: "Invalid form data."}); }
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return res.status(400).json({error: "Invalid form data."});
  }
  // Honeypot: do not mail obvious automated spam.
  if (data.website) return res.status(200).json({ok: true});

  const message = typeof data.requirements === "string" ? data.requirements.trim() : "";
  if (message.length < 5 || message.length > 5000) {
    return res.status(400).json({error: "Please describe your part (5 to 5,000 characters)."});
  }
  const drawing = data.drawing;
  if (!drawing || typeof drawing !== "object" ||
      typeof drawing.name !== "string" || typeof drawing.content !== "string") {
    return res.status(400).json({error: "Please attach your part drawing."});
  }
  const originalName = drawing.name.split(/[\\/]/).pop() || "";
  const filename = originalName.replace(/[^a-zA-Z0-9_.() -]/g, "_").slice(0,130);
  const extension = (filename.split(".").pop() || "").toLowerCase();
  const allowed = {
    pdf: "application/pdf",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    dxf: "application/dxf",
    dwg: "application/acad",
    step: "application/step",
    stp: "application/step"
  };
  if (!allowed[extension] || !filename || drawing.content.length > 2_800_000 ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(drawing.content)) {
    return res.status(400).json({error: "Unsupported or oversized drawing. Attach PDF, image, DXF, DWG, STEP or STP up to 2 MB."});
  }
  const bytes = Buffer.from(drawing.content, "base64");
  if (bytes.length === 0 || bytes.length > 2 * 1024 * 1024) {
    return res.status(413).json({error: "Drawing must be under 2 MB."});
  }

  // Basic file-signature checks for common document/image formats.
  if (extension === "pdf" && bytes.subarray(0,5).toString("ascii") !== "%PDF-") {
    return res.status(400).json({error: "This does not look like a valid PDF."});
  }
  if (extension === "png" && bytes.subarray(0,8).toString("hex") !== "89504e470d0a1a0a") {
    return res.status(400).json({error: "This does not look like a valid PNG image."});
  }
  if (["jpg","jpeg"].includes(extension) && bytes.subarray(0,3).toString("hex") !== "ffd8ff") {
    return res.status(400).json({error: "This does not look like a valid JPG image."});
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return res.status(503).json({error: "Enquiry delivery is not configured yet. Please try again later."});
  }

  try {
    const send = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {Authorization: "Bearer " + apiKey, "Content-Type": "application/json"},
      body: JSON.stringify({
        from,
        to: [to],
        subject: "New AKSA Part Enquiry — " + filename,
        text: "A visitor sent an anonymous part enquiry.\n\nPART / WORK REQUIRED:\n" +
          message + "\n\nDRAWING ATTACHED:\n" + filename +
          "\n\nThis is an enquiry, not a confirmed order. No contact details were requested.",
        attachments: [{filename, content: drawing.content}]
      }),
      signal: AbortSignal.timeout(15000)
    });
    if (!send.ok) {
      console.error("Email provider returned", send.status);
      return res.status(502).json({error: "Delivery failed. Please try again later."});
    }
    return res.status(200).json({ok: true});
  } catch (err) {
    console.error("Enquiry delivery error", String(err?.message || "unknown"));
    return res.status(502).json({error: "Unable to deliver the drawing. Please try again."});
  }
};
