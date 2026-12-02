"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Check, LoaderCircle } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { useForm, useWatch, type FieldError, type UseFormRegisterReturn } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Lines } from "@/components/ui/Lines";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import {
  contactSchema,
  inquiryTypes,
  type ContactData,
  type ContactInput,
  type ContactResponse,
} from "@/lib/contact-schema";
import { cn } from "@/lib/cn";
import { INQUIRY_EVENT, takePendingInquiry } from "@/lib/inquiry";
import type { InquiryType } from "@/content/copy";

type Status = "idle" | "sent" | "not_configured" | "rate_limited" | "failed";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", company: "", message: "", website: "" },
  });

  const selectedType = useWatch({ control, name: "inquiryType" });

  // CTAs elsewhere on the site can pre-select the inquiry type.
  useEffect(() => {
    const apply = (type: InquiryType | null) => {
      if (type && (inquiryTypes as readonly string[]).includes(type)) {
        setStatus("idle");
        setValue("inquiryType", type, { shouldDirty: true });
      }
    };
    apply(takePendingInquiry());
    const onRequest = (e: Event) => {
      apply((e as CustomEvent<InquiryType>).detail);
      takePendingInquiry();
    };
    window.addEventListener(INQUIRY_EVENT, onRequest);
    return () => window.removeEventListener(INQUIRY_EVENT, onRequest);
  }, [setValue]);

  const onSubmit = async (data: ContactData) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => null)) as ContactResponse | null;

      if (res.ok && body?.ok) {
        setSentTo(data.email);
        setStatus("sent");
        reset();
        return;
      }
      if (body && !body.ok) {
        if (body.code === "invalid" && body.fields) {
          for (const [k, msg] of Object.entries(body.fields)) setError(k as keyof ContactInput, { message: msg });
          return;
        }
        if (body.code === "not_configured") return setStatus("not_configured");
        if (body.code === "rate_limited") return setStatus("rate_limited");
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-charcoal py-[clamp(5rem,3rem+6vw,9.5rem)]">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Lines id="contact-title" lines={copy.contact.headline} className="t-h2" indent="pl-[0.6em]" />
          <p data-reveal="fade" className="t-lead mt-10 max-w-[44ch] text-bone/70">
            {copy.contact.body}
          </p>

          <dl data-reveal="fade" className="mt-14 grid gap-6 border-t border-bone/10 pt-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <dt className="t-small text-ash">Based in</dt>
              <dd className="mt-1 text-lg">{site.location.label}</dd>
            </div>
            <div>
              <dt className="t-small text-ash">Instagram</dt>
              <dd className="mt-1 text-lg">
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 pb-0.5">
                  <InstagramIcon size={17} />
                  {site.instagram.handle}
                </a>
              </dd>
            </div>
            <div>
              <dt className="t-small text-ash">Email</dt>
              <dd className="mt-1 text-lg">
                {site.email ? (
                  <a href={`mailto:${site.email}`} className="link-line pb-0.5">
                    {site.email}
                  </a>
                ) : (
                  <span className="text-bone/55">Business email to be confirmed</span>
                )}
              </dd>
            </div>
            {site.phone && (
              <div>
                <dt className="t-small text-ash">Phone</dt>
                <dd className="mt-1 text-lg">
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-line pb-0.5">
                    {site.phone}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex min-h-[28rem] flex-col justify-center border-t border-bone/10 pt-10"
                role="status"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-ink">
                  <Check size={24} aria-hidden="true" />
                </span>
                <h3 className="t-h3 mt-8">Message sent.</h3>
                <p className="mt-4 max-w-[42ch] text-bone/70">
                  Thank you for reaching out. The BeLit team will reply to <span className="text-bone">{sentTo}</span>.
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="link-line mt-8 self-start pb-1 text-bone/80 hover:text-bone">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="grid gap-x-8 gap-y-9 md:grid-cols-2"
                aria-describedby="contact-status"
              >
                <fieldset className="md:col-span-2">
                  <legend className="t-small text-ash">What can we help with?</legend>
                  <div className="mt-4 flex flex-wrap gap-2" role="radiogroup">
                    {inquiryTypes.map((t) => (
                      <label
                        key={t}
                        className={cn(
                          "relative cursor-pointer border px-4 py-2.5 text-[0.9375rem] transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-champagne",
                          selectedType === t
                            ? "border-champagne bg-champagne text-ink"
                            : "border-bone/20 text-bone/75 hover:border-bone/50 hover:text-bone",
                        )}
                      >
                        <input type="radio" value={t} className="sr-only" {...register("inquiryType")} />
                        {t}
                      </label>
                    ))}
                  </div>
                  <ErrorText error={errors.inquiryType} id="inquiryType-error" />
                </fieldset>

                <Field label="Full name" required error={errors.name} reg={register("name")} autoComplete="name" />
                <Field label="Email address" required type="email" error={errors.email} reg={register("email")} autoComplete="email" />
                <Field label="Phone number" type="tel" error={errors.phone} reg={register("phone")} autoComplete="tel" hint="Optional" />
                <Field label="Company / Brand" error={errors.company} reg={register("company")} autoComplete="organization" hint="Optional" />
                <Field label="Message" required multiline error={errors.message} reg={register("message")} className="md:col-span-2" />

                {/* Honeypot */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Website
                    <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
                  </label>
                </div>

                <div className="flex flex-col gap-6 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <p className="t-small max-w-[36ch] text-ash">We use your details only to reply to this enquiry.</p>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    icon={isSubmitting ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : undefined}
                  >
                    {isSubmitting ? "Sending…" : copy.contact.cta}
                  </Button>
                </div>

                <div id="contact-status" aria-live="polite" className="md:col-span-2">
                  {status !== "idle" && <StatusNote status={status} />}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function StatusNote({ status }: { status: Exclude<Status, "idle" | "sent"> }) {
  const ig = (
    <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
      {site.instagram.handle}
    </a>
  );
  const text = {
    not_configured: (
      <>Online enquiries aren&apos;t connected yet, so your message was not sent. Please message us on Instagram at {ig} in the meantime.</>
    ),
    rate_limited: <>Too many messages from this connection. Wait a few minutes and try again, or message us on Instagram at {ig}.</>,
    failed: <>Your message couldn&apos;t be sent. Check your connection and try again, or message us on Instagram at {ig}.</>,
  }[status];
  return <p className="border-l-2 border-[#e39a8a] pl-4 text-[0.9375rem] text-bone/85">{text}</p>;
}

function ErrorText({ error, id }: { error?: FieldError; id: string }) {
  if (!error?.message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-[#e39a8a]">
      {error.message}
    </p>
  );
}

function Field({
  label,
  reg,
  error,
  type = "text",
  required,
  multiline,
  hint,
  autoComplete,
  className,
}: {
  label: string;
  reg: UseFormRegisterReturn;
  error?: FieldError;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  hint?: string;
  autoComplete?: string;
  className?: string;
}) {
  const id = useId();
  const errId = `${id}-error`;
  const input =
    "peer w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-bone outline-none transition-colors duration-300 placeholder:text-bone/40 focus:border-champagne focus-visible:outline-none";
  const border = error ? "border-[#e39a8a]" : "border-bone/20 hover:border-bone/40";
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between t-small text-ash">
        <span>
          {label}
          {required && <span className="text-champagne"> *</span>}
        </span>
        {hint && <span className="text-bone/55">{hint}</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={5}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          aria-required={required}
          className={cn(input, border, "resize-y")}
          placeholder="Tell us about the brand, artist or event, and your timeline."
          {...reg}
        />
      ) : (
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          aria-required={required}
          className={cn(input, border)}
          {...reg}
        />
      )}
      <ErrorText error={error} id={errId} />
    </div>
  );
}
