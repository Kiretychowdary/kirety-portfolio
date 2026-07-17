import { Resend } from "resend";

let instance: Resend | null = null;

/** Returns null when RESEND_API_KEY isn't configured yet. */
export function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;

  if (!instance) {
    instance = new Resend(apiKey);
  }

  return instance;
}
