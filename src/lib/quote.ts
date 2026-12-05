import { services } from "@/config/site";

export const MESSAGE_MAX = 1000;

export const contactMethods = [
  { id: "phone", label: "Phone call" },
  { id: "text", label: "Text message" },
  { id: "email", label: "Email" },
] as const;

export const serviceOptions: { id: string; label: string }[] = [
  ...services.map((s) => ({ id: s.id, label: s.title })),
  { id: "not-sure", label: "Not sure yet" },
  { id: "other", label: "Something else" },
];

export type QuoteInput = {
  service: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  method: string;
  message: string;
  /** Honeypot. Real visitors never see or fill this. */
  website: string;
};

export type QuoteField = Exclude<keyof QuoteInput, "website">;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isServiceId(value: string | undefined): value is string {
  return !!value && serviceOptions.some((o) => o.id === value);
}

export function phoneIsRequired(method: string) {
  return method === "phone" || method === "text";
}

/** Used by both the form (instant feedback) and the API route (the real check). */
export function validateQuote(v: QuoteInput): QuoteErrors {
  const e: QuoteErrors = {};

  if (!isServiceId(v.service)) {
    e.service = "Choose the service that is closest to your problem.";
  }
  if (v.name.trim().length < 2) {
    e.name = "Please enter your name.";
  }
  if (!EMAIL.test(v.email.trim())) {
    e.email = "Enter a valid email address, like name@example.com.";
  }

  const digits = v.phone.replace(/\D/g, "");
  if (phoneIsRequired(v.method) && digits.length < 10) {
    e.phone = "Enter a phone number with area code so we can reach you.";
  } else if (v.phone.trim() && (digits.length < 10 || digits.length > 15)) {
    e.phone = "That phone number does not look complete.";
  }

  if (v.address.trim().length < 5) {
    e.address =
      "Enter the street address or ZIP code where the work is needed.";
  }
  if (!contactMethods.some((m) => m.id === v.method)) {
    e.method = "Choose how you would like us to reach you.";
  }
  if (v.message.trim().length < 10) {
    e.message = "Tell us a little about the problem (at least 10 characters).";
  } else if (v.message.length > MESSAGE_MAX) {
    e.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  }

  return e;
}
