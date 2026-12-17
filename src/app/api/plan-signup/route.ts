// Comfort Club sign-up requests from /hvac-maintenance-plans.
// Emails the office (same Resend setup and inbox as the contact form). The office then adds the
// plan in Housecall Pro and sends the agreement and payment link. No payment is taken here.

const PLAN_NAMES = [
  "Essential Care",
  "Comfort Plus",
  "Total Comfort",
  "Mini Split Comfort Plus",
  "Mini Split Total Comfort",
  "Tankless Care",
];

const CONTACT_TIMES = ["Morning", "Midday", "Afternoon", "Any time"];

type Payload = {
  plans?: unknown;
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  address?: unknown;
  city?: unknown;
  zip?: unknown;
  equipment?: unknown;
  bestTime?: unknown;
  website?: unknown; // honeypot: real people leave it empty
};

function clean(value: unknown, max = 500) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Bots fill every field. Pretend it worked so they don't retry.
  if (clean(payload.website)) return Response.json({ ok: true });

  const plans = Array.isArray(payload.plans)
    ? payload.plans.map((p) => clean(p, 60)).filter((p) => PLAN_NAMES.includes(p))
    : [];
  const name = clean(payload.name, 120);
  const phone = clean(payload.phone, 40);
  const email = clean(payload.email, 160).toLowerCase();
  const address = clean(payload.address, 200);
  const city = clean(payload.city, 80);
  const zip = clean(payload.zip, 10);
  const equipment = clean(payload.equipment, 1000);
  const bestTimeRaw = clean(payload.bestTime, 20);
  const bestTime = CONTACT_TIMES.includes(bestTimeRaw) ? bestTimeRaw : "Any time";

  if (plans.length === 0) {
    return Response.json({ error: "Please pick at least one plan." }, { status: 400 });
  }
  if (!name || !phone || !email || !address || !city) {
    return Response.json({ error: "Name, phone, email, address and city are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return Response.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  if (!resendApiKey || !toEmail || !fromEmail) {
    return Response.json({ error: "Email delivery is not configured." }, { status: 500 });
  }

  const rows: [string, string][] = [
    ["Plan(s)", plans.join(", ")],
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Service address", `${address}, ${city}${zip ? ` ${zip}` : ""}`],
    ["Best time to reach", bestTime],
    ["Equipment / notes", equipment || "Not provided"],
  ];

  const text = [
    "New Comfort Club sign-up - Green Core Heating & Air",
    "",
    "Next step: add the plan to this customer in Housecall Pro and send the agreement and payment link.",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e3e8e4; border-radius: 16px; overflow: hidden;">
      <div style="background: #123f25; color: #ffffff; padding: 20px 24px;">
        <div style="font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #b1e4bd;">Comfort Club</div>
        <div style="font-size: 22px; font-weight: 700; margin-top: 4px;">New plan sign-up: ${escapeHtml(plans.join(", "))}</div>
      </div>
      <div style="padding: 20px 24px;">
        <p style="margin: 0 0 14px; color: #5b6b62; font-size: 14px;">Next step: add the plan to this customer in Housecall Pro and send the agreement and payment link.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${rows
            .map(
              ([k, v]) => `<tr>
                <td style="padding: 10px 0; color: #5b6b62; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid #e3e8e4; vertical-align: top;">${escapeHtml(k)}</td>
                <td style="padding: 10px 0 10px 16px; color: #0f1b14; font-size: 15px; border-bottom: 1px solid #e3e8e4; white-space: pre-wrap;">${escapeHtml(v)}</td>
              </tr>`,
            )
            .join("")}
        </table>
      </div>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: `Comfort Club sign-up: ${plans.join(", ")} - ${name}`,
      reply_to: email,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Plan sign-up email failed:", await res.text());
    return Response.json({ error: "Unable to send right now." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
