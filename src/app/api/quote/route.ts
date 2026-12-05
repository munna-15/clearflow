import { validateQuote, type QuoteInput } from "@/lib/quote";

/**
 * DEMO SUBMISSION FLOW
 * --------------------
 * This endpoint validates a quote request and returns a demo reference.
 * It does NOT email, store, or forward anything, and it does not log the
 * visitor's personal details. ClearFlow Plumbing is a fictional brand, so
 * no request is ever received by a real business.
 *
 * To connect a real backend later, replace the block marked
 * "REAL DELIVERY GOES HERE" (for example: send via an email API, write to a
 * database or CRM, and add bot protection such as Cloudflare Turnstile).
 * Keep the validation and the response shape so the form keeps working.
 *
 * No runtime export is set on purpose: this runs on Cloudflare Workers
 * through OpenNext with the default settings.
 */

const NO_STORE = { "Cache-Control": "no-store" };

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "We could not read that request. Please try again." },
      { status: 400, headers: NO_STORE },
    );
  }

  const raw = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const input: QuoteInput = {
    service: text(raw.service, 60),
    name: text(raw.name, 120),
    email: text(raw.email, 200),
    phone: text(raw.phone, 40),
    address: text(raw.address, 200),
    method: text(raw.method, 20),
    message: text(raw.message, 2000),
    website: text(raw.website, 200),
  };

  // Honeypot: bots fill the hidden field. Pretend it worked, do nothing.
  if (input.website.trim() !== "") {
    return Response.json(
      { ok: true, demo: true, reference: "DEMO-00000000" },
      { headers: NO_STORE },
    );
  }

  const errors = validateQuote(input);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { ok: false, errors },
      { status: 400, headers: NO_STORE },
    );
  }

  // Short pause so the loading state is visible in the demo.
  await new Promise((resolve) => setTimeout(resolve, 700));

  // ---- REAL DELIVERY GOES HERE ----------------------------------------
  // e.g. await sendQuoteEmail(input); await saveLead(input);
  // ---------------------------------------------------------------------

  const reference = `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  return Response.json(
    { ok: true, demo: true, reference },
    { headers: NO_STORE },
  );
}
