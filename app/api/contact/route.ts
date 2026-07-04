import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { site } from "@/data/site";

const schema = z.object({
  company: z.string().trim().min(2, "Ange företagsnamn.").max(120),
  name: z.string().trim().min(2, "Ange kontaktperson.").max(120),
  phone: z.string().trim().min(6, "Ange ett giltigt telefonnummer.").max(40),
  email: z.email("Ange en giltig e-postadress."),
  industry: z.string().max(120).optional().nullable(),
  website: z.union([z.url("Webbadressen verkar inte vara giltig."), z.literal(""), z.null()]).optional(),
  services: z.array(z.string().max(80)).max(10),
  problem: z.string().trim().min(10, "Beskriv kort vad som fungerar dåligt.").max(3000),
  goal: z.string().trim().min(10, "Beskriv kort vad ni vill uppnå.").max(3000),
  budget: z.string().min(1, "Välj ett budgetintervall.").max(80),
  timeline: z.string().trim().min(2, "Ange önskad tidsplan.").max(180),
  message: z.string().max(5000).optional().nullable(),
  consent: z.literal(true, { error: "Godkännande krävs." }),
  website_confirm: z.string().max(0).optional().nullable(),
});

const attempts = new Map<string, { count: number; resetAt: number }>();

function allowed(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + 10 * 60_000 });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}

export async function POST(request: Request) {
  const headerStore = await headers();
  const ip = headerStore.get("x-forwarded-for")?.split(",")[0] || "local";
  if (!allowed(ip)) return NextResponse.json({ message: "För många försök. Vänta tio minuter och försök igen." }, { status: 429 });

  const body: unknown = await request.json().catch(() => null);
  const result = schema.safeParse(body);
  if (!result.success) return NextResponse.json({ message: result.error.issues[0]?.message || "Kontrollera formuläret." }, { status: 400 });

  const data = result.data;
  if (data.website_confirm) return NextResponse.json({ ok: true });

  const webhook = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK;
  const resendKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_FORM_RECIPIENT;

  try {
    if (webhook) {
      const response = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!response.ok) throw new Error("Webhook failed");
    }

    if (resendKey && recipient) {
      const summary = `Företag: ${data.company}\nValda tjänster: ${data.services.join(", ") || "Ej angivet"}\nBudget: ${data.budget}\nTidsplan: ${data.timeline}`;
      const messages = [
        {
          from: `${site.name} <onboarding@resend.dev>`,
          to: [recipient],
          reply_to: data.email,
          subject: `Ny förfrågan från ${data.company}`,
          text: `${summary}\n\nKontakt: ${data.name}, ${data.phone}, ${data.email}\n\nNuläge:\n${data.problem}\n\nMål:\n${data.goal}\n\n${data.message || ""}`,
        },
        {
          from: `${site.name} <onboarding@resend.dev>`,
          to: [data.email],
          reply_to: recipient,
          subject: "Vi har tagit emot er förfrågan",
          text: `Hej ${data.name.split(" ")[0]},\n\nTack för att ni kontaktade ${site.name}.\n\nVi har tagit emot er förfrågan och går nu igenom informationen. Vi återkommer normalt inom en arbetsdag.\n\nSammanfattning:\n\n${summary}\n\nNi kan svara direkt på detta mejl om ni vill komplettera något.\n\nMed vänliga hälsningar,\n\nRayn Hasan\n${site.name}`,
        },
      ];
      for (const message of messages) {
        const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" }, body: JSON.stringify(message) });
        if (!response.ok) throw new Error("Email failed");
      }
    }
  } catch {
    return NextResponse.json({ message: `Förfrågan kunde inte levereras. Mejla oss på ${site.email}.` }, { status: 502 });
  }

  if (!webhook && !(resendKey && recipient) && process.env.NODE_ENV === "production") {
    return NextResponse.json({ message: `Formuläret är inte anslutet ännu. Mejla oss på ${site.email}.` }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}
