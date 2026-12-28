export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

/**
 * Builds an encoded mailto URL so visitors can send their message directly
 * from their email client. Replace this helper with an API route or email
 * provider call (e.g., Resend / Formspree / EmailJS) when backend delivery
 * is configured.
 */
export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = values.subject.trim();
  const bodyLines = [
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    "",
    values.message.trim(),
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  // URLSearchParams encodes spaces as `+`; mailto clients expect `%20`.
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${recipientEmail}?${query}`;
}
