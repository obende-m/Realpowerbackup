"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, Loader2 } from "lucide-react";
import { AlertCircle, CheckCircle2 } from "@/components/ui/glyphs";

import {
  contactMethods,
  enquirySchema,
  enquiryTypes,
  type EnquiryField,
  type EnquiryResponse,
} from "@/lib/enquiry";
import { company, whatsappLink } from "@/content/site";

type Errors = Partial<Record<EnquiryField, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const fieldOrder: EnquiryField[] = ["name", "email", "phone", "enquiryType", "location", "message", "contactMethod"];

export function EnquiryForm() {
  const params = useSearchParams();
  const requestedType = params.get("type");
  const product = params.get("product");
  const initialType = enquiryTypes.find((t) => t === requestedType) ?? "";
  const initialMessage = product ? `I would like a quotation for: ${product}. ` : "";

  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [devLogged, setDevLogged] = useState(false);

  const read = () => Object.fromEntries(new FormData(formRef.current!).entries());

  const validateField = (name: EnquiryField) => {
    const result = enquirySchema.safeParse(read());
    const issue = result.success ? undefined : result.error.issues.find((i) => i.path[0] === name);
    setErrors((prev) => ({ ...prev, [name]: issue?.message }));
  };

  const focusFirstError = (errs: Errors) => {
    const first = fieldOrder.find((f) => errs[f]);
    if (!first) return;
    // Wait for the error state to render before moving focus to the first invalid field.
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setServerError("");

    const data = read();
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as EnquiryField;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      focusFirstError(errs);
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => null)) as EnquiryResponse | null;
      if (res.ok && body?.ok) {
        setDevLogged(body.delivery === "development-log");
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      if (body && !body.ok && body.fieldErrors) {
        setErrors(body.fieldErrors);
        focusFirstError(body.fieldErrors);
      }
      setServerError(body && !body.ok ? body.error : "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError(`We could not reach the server. Please check your connection, or call ${company.phones[0].display}.`);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <m.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[var(--radius-card)] bg-leaf-100 p-8 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="size-10 text-forest-800" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-forest-800">Thank you. Your enquiry has been sent.</h3>
        <p className="mt-3 max-w-lg text-ink/80">
          Our team will review your requirements and contact you shortly. For anything urgent, call{" "}
          <a className="font-semibold text-forest-800 underline" href={`tel:${company.phones[0].tel}`}>
            {company.phones[0].display}
          </a>
          .
        </p>
        {devLogged && (
          <p className="mt-4 rounded-lg bg-white/70 p-3 font-mono text-xs text-slate">
            Development mode: no email provider is configured, so this enquiry was saved to .data/enquiries.log.
          </p>
        )}
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-7">
          Send another enquiry
        </button>
      </m.div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-note" className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <p id="form-note" className="text-sm text-slate sm:col-span-2">
        Fields marked <span className="text-forest-800">*</span> are required. We use your details only to respond to this
        enquiry.
      </p>

      <Field label="Full name" name="name" required error={errors.name}>
        <input name="name" type="text" autoComplete="name" onBlur={() => validateField("name")} {...aria("name", errors)} className={inputCls(errors.name)} />
      </Field>
      <Field label="Email address" name="email" required error={errors.email}>
        <input name="email" type="email" autoComplete="email" inputMode="email" onBlur={() => validateField("email")} {...aria("email", errors)} className={inputCls(errors.email)} />
      </Field>
      <Field label="Phone number" name="phone" required error={errors.phone}>
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="0803 000 0000" onBlur={() => validateField("phone")} {...aria("phone", errors)} className={inputCls(errors.phone)} />
      </Field>
      <Field label="Organisation" name="organisation" hint="Optional" error={errors.organisation}>
        <input name="organisation" type="text" autoComplete="organization" {...aria("organisation", errors)} className={inputCls(errors.organisation)} />
      </Field>
      <Field label="Type of enquiry" name="enquiryType" required error={errors.enquiryType}>
        <select name="enquiryType" defaultValue={initialType} onChange={() => validateField("enquiryType")} {...aria("enquiryType", errors)} className={`${inputCls(errors.enquiryType)} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230a4527%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11`}>
          <option value="" disabled>
            Select an option
          </option>
          {enquiryTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Project location" name="location" required error={errors.location}>
        <input name="location" type="text" placeholder="e.g. Gwarinpa, Abuja" autoComplete="address-level2" onBlur={() => validateField("location")} {...aria("location", errors)} className={inputCls(errors.location)} />
      </Field>
      <Field label="Brief description of requirements" name="message" required error={errors.message} wide>
        <textarea
          name="message"
          rows={5}
          defaultValue={initialMessage}
          placeholder="What would you like to power, and what problems are you having with your current supply?"
          onBlur={() => validateField("message")}
          {...aria("message", errors)}
          className={`${inputCls(errors.message)} min-h-36 resize-y`}
        />
      </Field>

      <fieldset className="sm:col-span-2" aria-describedby={errors.contactMethod ? "contactMethod-error" : undefined}>
        <legend className="text-[0.92rem] font-semibold text-ink">
          Preferred contact method <span className="text-forest-800">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {contactMethods.map((c, i) => (
            <label key={c} className="relative cursor-pointer">
              <input
                type="radio"
                name="contactMethod"
                value={c}
                defaultChecked={i === 0}
                onChange={() => validateField("contactMethod")}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border border-forest-800/20 px-5 text-sm font-semibold text-ink/75 transition-colors peer-checked:border-forest-800 peer-checked:bg-forest-800 peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[2.5px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-solar-500 hover:border-forest-800">
                {c}
              </span>
            </label>
          ))}
        </div>
        {errors.contactMethod && <ErrorText id="contactMethod-error">{errors.contactMethod}</ErrorText>}
      </fieldset>

      {/* Honeypot for bots, hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <AnimatePresence>
        {status === "error" && serverError && (
          <m.div
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden sm:col-span-2"
          >
            <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[0.95rem] text-red-900">
              <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p>{serverError}</p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold underline">
                  Message us on WhatsApp instead
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={submitting} aria-busy={submitting} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="size-[1.05rem] animate-spin" aria-hidden="true" />
              Sending enquiry…
            </>
          ) : (
            <>
              Send Enquiry
              <ArrowRight className="arrow size-[1.05rem]" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-sm text-slate">
          Prefer to talk?{" "}
          <a href={`tel:${company.phones[0].tel}`} className="font-semibold text-forest-800 hover:underline">
            Call {company.phones[0].display}
          </a>
        </p>
      </div>
    </form>
  );
}

const aria = (name: EnquiryField, errors: Errors) => ({
  id: name,
  "aria-invalid": errors[name] ? true : undefined,
  "aria-describedby": errors[name] ? `${name}-error` : undefined,
});

const inputCls = (error?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3.5 text-[1rem] text-ink placeholder:text-mist/80 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 ${
    error
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-line hover:border-forest-800/40 focus:border-forest-800 focus:ring-leaf-100"
  }`;

function Field({
  label,
  name,
  required,
  hint,
  error,
  wide,
  children,
}: {
  label: string;
  name: EnquiryField;
  required?: boolean;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="mb-2 flex items-baseline justify-between text-[0.92rem] font-semibold text-ink">
        <span>
          {label} {required && <span className="text-forest-800">*</span>}
        </span>
        {hint && <span className="text-xs font-normal text-mist">{hint}</span>}
      </label>
      {children}
      {error && <ErrorText id={`${name}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-red-700">
      <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}
