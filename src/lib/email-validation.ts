// Common disposable email domains
const DISPOSABLE_DOMAINS = new Set([
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "mailinator.com",
  "throwaway.email",
  "yopmail.com",
  "temp-mail.org",
  "getnada.com",
  "maildrop.cc",
  "trashmail.com",
]);

export function isValidEmail(email: string): boolean {
  // Basic format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return false;
  }

  // Check for common format issues
  if (email.includes("..") || email.startsWith(".") || email.endsWith(".")) {
    return false;
  }

  return true;
}

export function isDisposableEmail(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  return domain ? DISPOSABLE_DOMAINS.has(domain) : false;
}

export function validateEmailForSubscription(email: string): {
  valid: boolean;
  error?: string;
} {
  if (!isValidEmail(email)) {
    return { valid: false, error: "Invalid email address format" };
  }

  if (isDisposableEmail(email)) {
    return {
      valid: false,
      error: "Disposable email addresses are not allowed",
    };
  }

  return { valid: true };
}
