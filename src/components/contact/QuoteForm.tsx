"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Phone,
  RotateCcw,
} from "lucide-react";
import { site } from "@/config/site";
import {
  MESSAGE_MAX,
  contactMethods,
  phoneIsRequired,
  serviceOptions,
  validateQuote,
  type QuoteErrors,
  type QuoteField,
  type QuoteInput,
} from "@/lib/quote";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  initialService?: string;
  initialAddress?: string;
};

const FIELD_ORDER: QuoteField[] = [
  "service",
  "name",
  "email",
  "phone",
  "address",
  "method",
  "message",
];

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3.5 text-navy placeholder:text-muted/70 transition-colors focus:border-blue";

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold">
        {label}
        {required ? (
          <span className="text-orange" aria-hidden>
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700"
        >
          <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm({ initialService = "", initialAddress = "" }: Props) {
  const initial: QuoteInput = {
    service: initialService,
    name: "",
    email: "",
    phone: "",
    address: initialAddress,
    method: "phone",
    message: "",
    website: "",
  };

  const [values, setValues] = useState<QuoteInput>(initial);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState<QuoteInput | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  function setField(key: keyof QuoteInput, value: string) {
    const next = { ...values, [key]: value };
    setValues(next);

    // Clear or refresh an error that is already showing, as the visitor fixes it.
    if (key !== "website") {
      const field = key as QuoteField;
      const fresh = validateQuote(next);
      setErrors((prev) => {
        const updated = { ...prev };
        if (updated[field]) {
          if (fresh[field]) updated[field] = fresh[field];
          else delete updated[field];
        }
        // The contact method decides whether the phone number is required.
        if (key === "method" && updated.phone && !fresh.phone)
          delete updated.phone;
        return updated;
      });
    }
  }

  function validateField(field: QuoteField) {
    const message = validateQuote(values)[field];
    setErrors((prev) => {
      const updated = { ...prev };
      if (message) updated[field] = message;
      else delete updated[field];
      return updated;
    });
  }

  function fieldProps(field: QuoteField, hasHint = false) {
    const describedBy = [
      hasHint ? `quote-${field}-hint` : "",
      errors[field] ? `quote-${field}-error` : "",
    ]
      .filter(Boolean)
      .join(" ");
    return {
      id: `quote-${field}`,
      name: field,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": describedBy || undefined,
      onBlur: () => validateField(field),
      className: `${inputBase} ${errors[field] ? "border-red-600" : "border-navy/20"}`,
    } as const;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const found = validateQuote(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = FIELD_ORDER.find((f) => found[f]);
      if (firstInvalid)
        document.getElementById(`quote-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reference?: string;
        errors?: QuoteErrors;
        error?: string;
      } | null;

      if (response.ok && data?.ok) {
        setReference(data.reference ?? "");
        setSubmitted(values);
        setStatus("success");
        return;
      }

      if (response.status === 400 && data?.errors) {
        setErrors(data.errors);
        setStatus("idle");
        const firstInvalid = FIELD_ORDER.find((f) => data.errors?.[f]);
        if (firstInvalid)
          document.getElementById(`quote-${firstInvalid}`)?.focus();
        return;
      }

      setServerMessage(
        data?.error ??
          "Something went wrong on our side. Your details are still here.",
      );
      setStatus("error");
    } catch {
      setServerMessage(
        "We could not reach the server. Check your connection and try again.",
      );
      setStatus("error");
    }
  }

  function reset() {
    setValues(initial);
    setErrors({});
    setSubmitted(null);
    setReference("");
    setServerMessage("");
    setStatus("idle");
  }

  /* ---------- Success ---------- */
  if (status === "success" && submitted) {
    const serviceLabel =
      serviceOptions.find((o) => o.id === submitted.service)?.label ??
      "Plumbing service";
    const methodLabel =
      contactMethods
        .find((m) => m.id === submitted.method)
        ?.label.toLowerCase() ?? "";

    return (
      <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-10" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-blue/10 text-blue">
          <CheckCircle2 aria-hidden className="h-7 w-7" />
        </span>
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-6 font-display text-3xl font-extrabold tracking-tight focus:outline-none"
        >
          Demo request received, {submitted.name.trim().split(" ")[0]}
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Here is what would happen next with a real company: someone would
          review your request and reach you by {methodLabel} to talk through the
          options.
        </p>

        <p className="mt-6 flex items-start gap-3 rounded-xl border border-orange/50 bg-orange/10 p-4 text-sm leading-relaxed">
          <AlertTriangle
            aria-hidden
            className="mt-0.5 h-5 w-5 shrink-0 text-orange"
          />
          <span>
            <span className="font-bold">This is a demo.</span> ClearFlow
            Plumbing is a fictional brand. Your request was not sent to, or
            stored by, any plumbing company. If you have a real plumbing
            emergency, call a licensed local plumber.
          </span>
        </p>

        <dl className="mt-6 divide-y divide-navy/10 rounded-2xl border border-navy/10 text-sm">
          <div className="flex justify-between gap-4 px-5 py-3.5">
            <dt className="text-muted">Demo reference</dt>
            <dd className="font-mono font-bold">{reference}</dd>
          </div>
          <div className="flex justify-between gap-4 px-5 py-3.5">
            <dt className="text-muted">Service</dt>
            <dd className="text-right font-semibold">{serviceLabel}</dd>
          </div>
          <div className="flex justify-between gap-4 px-5 py-3.5">
            <dt className="text-muted">Service address</dt>
            <dd className="text-right font-semibold">{submitted.address}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 font-bold text-navy hover:brightness-95"
          >
            <RotateCcw aria-hidden className="h-4 w-4" />
            Send another request
          </button>
          <a
            href={site.phone.href}
            className="flex items-center justify-center gap-2 rounded-full border border-navy/20 px-7 py-3.5 font-bold hover:border-blue hover:text-blue"
          >
            <Phone aria-hidden className="h-4 w-4" />
            {site.phone.display}
          </a>
        </div>
      </div>
    );
  }

  /* ---------- Form ---------- */
  const errorList = FIELD_ORDER.filter((f) => errors[f]);
  const submitting = status === "submitting";
  const phoneRequired = phoneIsRequired(values.method);

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
      <h2 className="font-display text-3xl font-extrabold tracking-tight">
        Request a free quote
      </h2>
      <p className="mt-2 leading-relaxed text-muted">
        Tell us what is happening. Fields marked{" "}
        <span className="font-bold text-orange">*</span> are required.
      </p>

      <p className="mt-6 flex items-start gap-3 rounded-xl bg-navy p-4 text-sm leading-relaxed text-white">
        <AlertTriangle
          aria-hidden
          className="mt-0.5 h-5 w-5 shrink-0 text-orange"
        />
        <span>
          <span className="font-bold">Water running or sewage backing up?</span>{" "}
          Call{" "}
          <a
            href={site.phone.href}
            className="font-bold text-orange underline-offset-4 hover:underline"
          >
            {site.phone.display}
          </a>{" "}
          instead of filling out the form.
        </span>
      </p>

      {status === "error" && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm leading-relaxed text-red-900 focus:outline-none"
        >
          <p className="flex items-start gap-2 font-bold">
            <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            We could not submit your request
          </p>
          <p className="mt-1">{serverMessage}</p>
        </div>
      )}

      {errorList.length > 0 && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <p className="font-bold">
            Please fix{" "}
            {errorList.length === 1 ? "1 field" : `${errorList.length} fields`}{" "}
            to continue:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            {errorList.map((f) => (
              <li key={f}>
                <a
                  href={`#quote-${f}`}
                  className="underline underline-offset-2"
                >
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-6">
        <Field
          id="quote-service"
          label="What do you need help with?"
          required
          error={errors.service}
        >
          <select
            {...fieldProps("service")}
            value={values.service}
            onChange={(e) => setField("service", e.target.value)}
            disabled={submitting}
          >
            <option value="">Choose a service</option>
            {serviceOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="quote-name" label="Your name" required error={errors.name}>
            <input
              {...fieldProps("name")}
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => setField("name", e.target.value)}
              disabled={submitting}
            />
          </Field>
          <Field id="quote-email" label="Email" required error={errors.email}>
            <input
              {...fieldProps("email")}
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              disabled={submitting}
            />
          </Field>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field
            id="quote-phone"
            label="Phone"
            required={phoneRequired}
            hint={phoneRequired ? "We will use this to reach you." : undefined}
            error={errors.phone}
          >
            <input
              {...fieldProps("phone", phoneRequired)}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="(512) 555-0100"
              value={values.phone}
              onChange={(e) => setField("phone", e.target.value)}
              disabled={submitting}
            />
          </Field>
          <Field
            id="quote-address"
            label="Service address or ZIP"
            required
            hint="Where the work is needed."
            error={errors.address}
          >
            <input
              {...fieldProps("address", true)}
              type="text"
              autoComplete="street-address"
              value={values.address}
              onChange={(e) => setField("address", e.target.value)}
              disabled={submitting}
            />
          </Field>
        </div>

        <fieldset disabled={submitting}>
          <legend className="text-sm font-bold">
            Best way to reach you
            <span className="text-orange" aria-hidden>
              {" "}
              *
            </span>
          </legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-3">
            {contactMethods.map((m) => (
              <label
                key={m.id}
                className="flex cursor-pointer items-center justify-center rounded-xl border border-navy/20 px-4 py-3.5 text-center text-sm font-semibold transition-colors hover:border-blue has-[input:checked]:border-navy has-[input:checked]:bg-navy has-[input:checked]:text-white has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-orange"
              >
                <input
                  type="radio"
                  name="method"
                  value={m.id}
                  checked={values.method === m.id}
                  onChange={() => setField("method", m.id)}
                  className="sr-only"
                />
                {m.label}
              </label>
            ))}
          </div>
          {errors.method && (
            <p className="mt-1.5 text-sm font-medium text-red-700">
              {errors.method}
            </p>
          )}
        </fieldset>

        <Field
          id="quote-message"
          label="Tell us about the problem"
          required
          hint="What you see, hear, or smell helps us bring the right tools."
          error={errors.message}
        >
          <textarea
            {...fieldProps("message", true)}
            rows={5}
            maxLength={MESSAGE_MAX}
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
            disabled={submitting}
          />
          <p className="mt-1.5 text-right text-xs text-muted" aria-hidden>
            {values.message.length}/{MESSAGE_MAX}
          </p>
        </Field>

        {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
        <div
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="quote-website">Website</label>
          <input
            id="quote-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => setField("website", e.target.value)}
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-orange px-8 py-4 font-display text-lg font-extrabold text-navy shadow-lg shadow-orange/25 transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 aria-hidden className="h-5 w-5 animate-spin" />
                Sending request
              </>
            ) : (
              "Request my free quote"
            )}
          </button>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Demo form. Your request is checked but not sent to or stored by any
            real business.
          </p>
        </div>
      </form>
    </div>
  );
}
