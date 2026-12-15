export function validate(name: string, email: string) {
  const errors: { name?: string; email?: string } = {};
  if (!name.trim()) errors.name = "Enter your name.";
  const address = email.trim();
  if (!address) errors.email = "Enter your email address.";
  else if (
    !/^[^\s@.]+(?:\.[^\s@.]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(
      address,
    )
  ) {
    errors.email = "Use a valid email, like alex@example.com.";
  }
  return errors;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function trackSignup() {
  window.dataLayer ??= [];
  window.dataLayer.push({event: "generate_lead", plan: "starter"})
}
