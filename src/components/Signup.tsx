import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackSignup, validate } from "../lib/signup";

export default function Signup() {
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
      <h3>{success ? "Thanks for signing up!" : "Sign up for Starter"}</h3>
      <div role="status">{success && "Your Starter signup is complete."}</div>
      {!success && (
        <form ref={fields} method="post" noValidate onSubmit={submit}>
          {(["name", "email"] as const).map((field) => (
            <div key={field}>
              <label htmlFor={field}>
                {field === "name" ? "Name" : "Email"}
              </label>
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
                {errors[field]}
              </p>
            </div>
          ))}
          <button type="submit" disabled={!ready} className="cta">
            Get started{" "}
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
