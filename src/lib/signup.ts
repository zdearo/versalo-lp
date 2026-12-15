export function validate(name: string, email: string) {
  const errors: { name?: "missingName"; email?: "missingEmail" | "invalidEmail" } = {};
  if (!name.trim()) errors.name = "missingName";
  const address = email.trim();
  if (!address) errors.email = "missingEmail";
  else if (
    address.length > 254 ||
    address.indexOf("@") > 64 ||
    !/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(
      address,
    )
  ) {
    errors.email = "invalidEmail";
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
