import type { Copy } from "../lib/locales";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackSignup, validate } from "../lib/signup";

export default function Signup({ text }: { text: Copy["form"] }) {
  const done = useRef(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const fields = useRef<HTMLFormElement>(null);

  function check() {
    const data = new FormData(fields.current!);
    return validate(String(data.get("name")), String(data.get("email")));
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (done.current) return;
    const result = check();
    setErrors(result);
    const first = result.name ? "name" : result.email ? "email" : null;
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }
    done.current = true;
    trackSignup();
    setSuccess(true);
  }

  return (
    <div id="signup">
      <h3>{success ? text.thanks : text.heading}</h3>
      <div role="status">{success && text.success}</div>
      {!success && (
        <form ref={fields} method="post" noValidate onSubmit={submit}>
          {(["name", "email"] as const).map((field) => (
            <div key={field}>
              <label htmlFor={field}>{text[field]}</label>
              <input
                id={field}
                type={field === "email" ? "email" : "text"}
                placeholder={
                  field === "name" ? "Alex Rivera" : "alex@example.com"
                }
                autoComplete={field}
                name={field}
                required
                aria-invalid={!!errors[field]}
                aria-describedby={field + "-error"}
                onChange={() => {
                  if (errors[field] && !check()[field])
                    setErrors({ ...errors, [field]: undefined });
                }}
              />
              <p className="error" id={field + "-error"} aria-live="polite">
                {errors[field] && text[errors[field]]}
              </p>
            </div>
          ))}
          <button type="submit" disabled={!ready} className="cta">
            {text.submit}{" "}
            <svg
              width="1em"
              height="1em"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12h18m-8-8 8 8-8 8" />
            </svg>
          </button>
        </form>
      )}
    </div>
  );
}
