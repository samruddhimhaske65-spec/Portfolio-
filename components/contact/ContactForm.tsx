"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, ExternalLink, Info, Send } from "lucide-react";
import { Button, Card } from "@/components/ui";
import {
  buildMailtoHref,
  INITIAL_CONTACT_VALUES,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  recipientEmail: string;
}

const INPUT_BASE =
  "w-full rounded-xl border bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-subtle transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-primary/35 focus:border-accent-primary sm:text-[15px]";

export function ContactForm({ recipientEmail }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [draftMailtoHref, setDraftMailtoHref] = useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as keyof ContactFormValues;

    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (draftMailtoHref) {
      setDraftMailtoHref(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setDraftMailtoHref(null);
      return;
    }

    setErrors({});
    const mailtoHref = buildMailtoHref(recipientEmail, values);
    setDraftMailtoHref(mailtoHref);
    window.location.href = mailtoHref;
  };

  return (
    <Card accent="gradient" className="p-6 sm:p-8">

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5"
        aria-label="Contact form"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-fullName"
              className="text-sm font-medium text-foreground/95"
            >
              Full Name
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
              className={cn(
                INPUT_BASE,
                errors.fullName ? "border-rose-400/70" : "border-border"
              )}
            />
            {errors.fullName ? (
              <p
                id="contact-fullName-error"
                role="alert"
                className="inline-flex items-center gap-1.5 text-xs text-rose-300"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.fullName}
              </p>
            ) : null}
          </div>

          {/* Email Address */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="text-sm font-medium text-foreground/95"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={cn(
                INPUT_BASE,
                errors.email ? "border-rose-400/70" : "border-border"
              )}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                role="alert"
                className="inline-flex items-center gap-1.5 text-xs text-rose-300"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-subject"
            className="text-sm font-medium text-foreground/95"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="What would you like to discuss?"
            value={values.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={cn(
              INPUT_BASE,
              errors.subject ? "border-rose-400/70" : "border-border"
            )}
          />
          {errors.subject ? (
            <p
              id="contact-subject-error"
              role="alert"
              className="inline-flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.subject}
            </p>
          ) : null}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="text-sm font-medium text-foreground/95"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Write your message here..."
            value={values.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(
              INPUT_BASE,
              "resize-y min-h-[132px]",
              errors.message ? "border-rose-400/70" : "border-border"
            )}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="inline-flex items-center gap-1.5 text-xs text-rose-300"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.message}
            </p>
          ) : null}
        </div>

        {/* Submit & Honest Delivery Note */}
        <div className="flex flex-col gap-3 pt-1">
          <Button type="submit" variant="primary" size="md" className="w-full sm:w-fit">
            Send Message
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>

          <p className="flex items-start gap-2 text-xs leading-relaxed text-subtle">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-secondary" aria-hidden="true" />
            <span>
              No backend email service is configured yet. Submitting opens your
              default email client with your message pre-filled to send directly.
            </span>
          </p>

          {draftMailtoHref ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-accent-secondary/35 bg-accent-secondary/10 px-4 py-3 text-xs leading-relaxed text-blue-200"
            >
              <p>
                Your message draft is ready in your email app. Nothing has been
                submitted automatically—please review and hit send there.
              </p>
              <a
                href={draftMailtoHref}
                className="mt-2 inline-flex items-center gap-1.5 font-medium text-white underline underline-offset-4 hover:text-violet-300"
              >
                Open email draft again
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : null}
        </div>
      </form>
    </Card>
  );
}
