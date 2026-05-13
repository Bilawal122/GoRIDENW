"use client";

import { useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/lib/actions/submitEnquiry";
import type { EnquiryResult } from "@/types/enquiry";
import { cars } from "@/lib/cars";

const fieldClasses =
  "w-full bg-paper-dim border border-ink/15 rounded-xl px-4 h-12 text-ink placeholder:text-ink/40 focus:outline-none focus:border-ink focus:bg-paper transition-colors";

export function ContactForm() {
  const params = useSearchParams();
  const presetCar = params.get("car") ?? "";
  const formRef = useRef<HTMLFormElement>(null);

  const [state, formAction, pending] = useActionState<
    EnquiryResult | null,
    FormData
  >(submitEnquiry, null);

  useEffect(() => {
    if (state?.ok && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  if (state?.ok) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-[var(--brand-yellow)] p-8 text-ink"
      >
        <CheckCircle2 className="h-9 w-9 mb-4" />
        <h3 className="font-display uppercase text-3xl leading-tight">
          Got it.
        </h3>
        <p className="mt-3 text-ink/85 leading-relaxed max-w-md">
          Thanks for reaching out. We'll be back to you within a few hours
          during opening times — usually a lot sooner. Hold tight.
        </p>
      </motion.div>
    );
  }

  const fieldError = (name: string) =>
    state && !state.ok ? state.fieldErrors?.[name as never] : undefined;

  return (
    <form ref={formRef} action={formAction} className="space-y-4" noValidate>
      {state && !state.ok && state.error && !state.fieldErrors && (
        <div className="flex gap-3 items-start rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 px-4 py-3">
          <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
          <p className="text-sm">{state.error}</p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full name" name="name" error={fieldError("name")}>
          <input
            type="text"
            name="name"
            required
            placeholder="e.g. Imran Sami"
            autoComplete="name"
            className={fieldClasses}
          />
        </Field>
        <Field label="Phone" name="phone" error={fieldError("phone")}>
          <input
            type="tel"
            name="phone"
            required
            placeholder="07…"
            autoComplete="tel"
            className={fieldClasses}
          />
        </Field>
      </div>

      <Field label="Email" name="email" error={fieldError("email")}>
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          className={fieldClasses}
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Your council" name="council" optional>
          <input
            type="text"
            name="council"
            placeholder="e.g. TfL / Wolverhampton"
            className={fieldClasses}
          />
        </Field>
        <Field label="Preferred car" name="car" optional>
          <select
            name="car"
            defaultValue={presetCar}
            className={`${fieldClasses} appearance-none pr-9`}
          >
            <option value="">Open to suggestions</option>
            {cars.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} — £{c.pricePerWeek}/wk
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Start date" name="startDate" optional>
        <input
          type="text"
          name="startDate"
          placeholder="ASAP / next week / specific date"
          className={fieldClasses}
        />
      </Field>

      <Field label="Anything else?" name="message" optional>
        <textarea
          name="message"
          rows={4}
          placeholder="Existing renter? Specific car? Questions? Drop them here."
          className={`${fieldClasses} h-auto py-3 resize-none`}
        />
      </Field>

      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-px w-px"
      />

      <button
        type="submit"
        disabled={pending}
        className="group/submit relative inline-flex w-full sm:w-auto items-center justify-center gap-2 h-14 rounded-full bg-ink text-paper px-7 text-sm uppercase tracking-[0.12em] font-medium hover:bg-ink-soft transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <AnimatePresence mode="wait" initial={false}>
          {pending ? (
            <motion.span
              key="pending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Send enquiry
            </motion.span>
          )}
        </AnimatePresence>
      </button>
      <p className="text-xs text-ink/50 leading-relaxed mt-2">
        We'll only use these details to reply to your enquiry. No marketing,
        no spam.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  optional,
  error,
  children,
}: {
  label: string;
  name: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-xs uppercase tracking-[0.15em] text-ink/55 mb-1.5">
        <span>{label}</span>
        {optional && <span className="text-ink/35 normal-case tracking-normal">Optional</span>}
      </span>
      <div className="relative">{children}</div>
      {error && (
        <span id={`${name}-error`} className="mt-1.5 inline-block text-xs text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}
