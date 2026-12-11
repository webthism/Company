import { NextResponse } from "next/server";

const INBOX = "admin@webthism.com";

const FIELDS = {
  name: { label: "Name", max: 80, required: true },
  institute: { label: "Institute", max: 120, required: true },
  phone: { label: "WhatsApp", max: 20, required: true },
  city: { label: "City", max: 60, required: true },
  students: { label: "Students", max: 30, required: false },
  plan: { label: "Interested in", max: 40, required: false },
  message: { label: "Message", max: 1500, required: false },
} as const;

type Field = keyof typeof FIELDS;

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (body.website) return NextResponse.json({ ok: true });

  const data = {} as Record<Field, string>;
  for (const key of Object.keys(FIELDS) as Field[]) {
    const raw = body[key];
    const value = typeof raw === "string" ? raw.trim() : "";
    const { required, max } = FIELDS[key];
    if ((required && !value) || value.length > max) {
      return NextResponse.json({ error: `Please check the ${FIELDS[key].label.toLowerCase()} field.` }, { status: 400 });
    }
    data[key] = value;
  }

  // Indian mobile: 10 digits, optionally prefixed with 91.
  const digits = data.phone.replace(/\D/g, "");
  if (!/^(91)?[6-9]\d{9}$/.test(digits)) {
    return NextResponse.json({ error: "Please enter a valid 10-digit WhatsApp number." }, { status: 400 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("Missing BREVO_API_KEY env var");
    return NextResponse.json({ error: "Server not configured" }, { status: 500 });
  }

  const rows = (Object.keys(FIELDS) as Field[])
    .filter((k) => data[k])
    .map((k) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${FIELDS[k].label}</td><td style="padding:4px 0">${escape(data[k]).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      sender: { name: "Webthism website", email: INBOX },
      to: [{ email: INBOX }],
      subject: `New enquiry: ${data.institute}, ${data.city}`.replace(/\s+/g, " "),
      htmlContent: `<p>New enquiry from the website.</p><table>${rows}</table><p><a href="https://wa.me/${digits.length === 10 ? "91" + digits : digits}">Reply on WhatsApp</a></p>`,
    }),
  });

  if (!res.ok) {
    console.error("Brevo send failed:", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
