import { INTERESTS } from "@/lib/site";

export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "interest" | "message", string>>;

const required = (field: string) => `The ${field} field is required.`;
const CONTROL_CHARS = /\p{Cc}/u;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[0-9+().\-\s]{7,25}$/;

/** Client-side checks so visitors get instant, specific feedback. Formspree validates again. */
export function validateContact(data: FormData): ContactErrors {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const errors: ContactErrors = {};

  const name = get("name");
  if (!name) errors.name = required("name");
  else if (name.length > 100 || CONTROL_CHARS.test(name)) errors.name = "Please enter a valid name.";

  const email = get("email");
  if (!email) errors.email = required("email");
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = "Please enter a valid email address.";

  const phone = get("phone");
  if (!phone) errors.phone = required("phone");
  else if (!PHONE.test(phone)) errors.phone = "Please enter a valid phone number.";

  if (!(INTERESTS as readonly string[]).includes(get("interest"))) errors.interest = "Please select a product.";

  if (get("message").length > 2000) errors.message = "Message must be 2000 characters or fewer.";

  return errors;
}
