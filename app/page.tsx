"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import Brand from "./Brand";
import BrandPanel from "./BrandPanel";
import ThemeToggle from "./ThemeToggle";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("temp-form-data:login-form") || "{}");
      setEmail(saved.email || "");
      setPassword("");
      setRemember(Boolean(saved.remember));
    } catch {
      // Keep an empty form when temporary session data is unavailable.
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(
      "temp-form-data:login-form",
      JSON.stringify({ email, remember }),
    );
  }, [email, remember]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 1800);
  }

  return (
    <main className="auth-shell">
      <section className="form-panel">
        <Brand />
        <ThemeToggle />

        <div className="form-wrap">
          <div className="form-heading">
            <h2>Welcome back</h2>
            <p>Log in to continue to your workspace.</p>
          </div>

          <form id="login-form" className="auth-form active" noValidate onSubmit={submit}>
            <div className="field">
              <label htmlFor="login-email">Email address</label>
              <input id="login-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
              <span className="error" aria-live="polite" />
            </div>
            <div className="field">
              <div className="label-row">
                <label htmlFor="login-password">Password</label>
                <a href="#">Forgot password?</a>
              </div>
              <div className="password-wrap">
                <input id="login-password" name="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
                <button className="password-toggle" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" /><circle cx="12" cy="12" r="2.5" /></svg>
                </button>
              </div>
              <span className="error" aria-live="polite" />
            </div>
            <label className="check-row">
              <input type="checkbox" name="remember" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
              <span className="custom-check" />
              <span>Keep me logged in</span>
            </label>
            <button className="submit-button" type="submit">{submitted ? "Logged in ✓" : <>Log in <span aria-hidden="true">→</span></>}</button>
          </form>

          <div className="divider"><span>or continue with</span></div>
          <div className="social-buttons">
            <button type="button" aria-label="Continue with Google">Google</button>
          </div>
          <p className="register-prompt">Don&apos;t have an account? <Link href="/register">Register as Vendor or Client</Link></p>
        </div>
        <footer className="form-footer"><span>Copyright © 2026 Constructionsetu</span><a href="#">Privacy Policy</a></footer>
      </section>
      <BrandPanel />
    </main>
  );
}
