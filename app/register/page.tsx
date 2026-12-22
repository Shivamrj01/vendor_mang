"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import Brand from "../Brand";
import BrandPanel from "../BrandPanel";
import ThemeToggle from "../ThemeToggle";

function PasswordField({ id, name, placeholder }: { id: string; name: string; placeholder: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="password-wrap">
      <input id={id} name={name} type={visible ? "text" : "password"} placeholder={placeholder} autoComplete="new-password" minLength={8} required />
      <button className="password-toggle" type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible((value) => !value)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z" /><circle cx="12" cy="12" r="2.5" /></svg>
      </button>
    </div>
  );
}

function useFormSession(formId: string) {
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(`temp-form-data:${formId}`) || "{}");
      const form = document.getElementById(formId) as HTMLFormElement | null;
      if (!form) return;
      Array.from(form.elements).forEach((element) => {
        if (!(element instanceof HTMLInputElement || element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement)) return;
        if (!element.name || element.type === "password" || element.type === "file") return;
        if (!Object.prototype.hasOwnProperty.call(saved, element.name)) return;
        if (element instanceof HTMLInputElement && element.type === "checkbox") element.checked = Boolean(saved[element.name]);
        else element.value = saved[element.name];
      });
      const range = form.querySelector<HTMLInputElement>("input[type=range]");
      const rangeValue = form.querySelector("#range-value");
      if (range && rangeValue) rangeValue.textContent = `${range.value} km`;
    } catch {
      // Keep the form usable if session storage is unavailable.
    }
  }, [formId]);

  useEffect(() => {
    const form = document.getElementById(formId) as HTMLFormElement | null;
    if (!form) return;
    const save = () => {
      const saved: Record<string, string | boolean> = {};
      Array.from(form.elements).forEach((element) => {
        if (!(element instanceof HTMLInputElement || element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement)) return;
        if (!element.name || element.type === "password" || element.type === "file") return;
        if (element instanceof HTMLInputElement && element.type === "checkbox") saved[element.name] = element.checked;
        else saved[element.name] = element.value;
      });
      sessionStorage.setItem(`temp-form-data:${formId}`, JSON.stringify(saved));
    };
    form.addEventListener("input", save);
    form.addEventListener("change", save);
    return () => {
      form.removeEventListener("input", save);
      form.removeEventListener("change", save);
    };
  }, [formId]);
}

export default function RegisterPage() {
  const [role, setRole] = useState<"vendor" | "client">("vendor");
  const [range, setRange] = useState(25);
  const [submitted, setSubmitted] = useState(false);
  useFormSession("register-form");
  useFormSession("client-form");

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
    <main className="auth-shell registration-shell">
      <section className="form-panel">
        <Brand />
        <ThemeToggle />
        <div className={`form-wrap ${role === "vendor" ? "register-mode" : "client-mode"}`}>
          <div className="form-heading">
            <p>{role === "vendor" ? "Complete your profile to start receiving work opportunities." : "Create your client account to manage your projects."}</p>
          </div>

          <form id="register-form" className={`auth-form ${role === "vendor" ? "active" : ""}`} noValidate onSubmit={submit}>
            <div className="vendor-grid">
              <div className="field"><label htmlFor="profile-picture">Profile picture *</label><input id="profile-picture" name="profile_picture" type="file" accept="image/*" required /><span className="error" /></div>
              <div className="field"><label htmlFor="firm-logo">Firm logo *</label><input id="firm-logo" name="firm_logo" type="file" accept="image/*" required /><span className="error" /></div>
              <div className="field"><label htmlFor="firm-name">Firm name *</label><input id="firm-name" name="firm_name" type="text" placeholder="Enter firm name" required /><span className="error" /></div>
              <div className="field"><label htmlFor="register-name">Name *</label><input id="register-name" name="name" type="text" placeholder="Enter full name" autoComplete="name" required /><span className="error" /></div>
              <div className="field"><label htmlFor="phone-number">Phone number *</label><input id="phone-number" name="phone" type="tel" placeholder="+91 98765 43210" required /><span className="error" /></div>
              <div className="field"><label htmlFor="whatsapp-number">WhatsApp number available?</label><select id="whatsapp-number" name="whatsapp" defaultValue=""><option value="">Select option</option><option value="yes">Yes</option><option value="no">No</option></select><span className="error" /></div>
              <div className="field"><label htmlFor="register-email">Email ID *</label><input id="register-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required /><span className="error" /></div>
              <div className="field"><label htmlFor="dob">Date of birth *</label><input id="dob" name="dob" type="date" required /><span className="error" /></div>
              <div className="field"><label htmlFor="firm-type">Firm type *</label><select id="firm-type" name="firm_type" required defaultValue=""><option value="" disabled>Select firm type</option><option>Proprietor</option><option>Partnership</option><option>Private Limited</option><option>Limited</option><option>LLP</option></select><span className="error" /></div>
              <div className="field"><label htmlFor="gst-number">GST number</label><input id="gst-number" name="gst" type="text" placeholder="Enter GST number" /><span className="error" /></div>
              <div className="field"><label htmlFor="msme-registration">MSME registration *</label><select id="msme-registration" name="msme" required defaultValue=""><option value="" disabled>Select status</option><option value="registered">Registered</option><option value="not-registered">Not registered</option></select><span className="error" /></div>
              <div className="field"><label htmlFor="previous-work">Previous work order</label><input id="previous-work" name="previous_work" type="file" accept=".pdf,.jpg,.jpeg,.png" /><span className="error" /></div>
              <div className="field"><label htmlFor="vendor-company">Vendor code company</label><input id="vendor-company" name="vendor_company" type="text" placeholder="Company name" /><span className="error" /></div>
              <div className="field"><label htmlFor="vendor-code">Vendor code number</label><input id="vendor-code" name="vendor_code" type="text" placeholder="Enter vendor code" /><span className="error" /></div>
              <div className="field"><label htmlFor="pf-esic">PF and ESIC registered *</label><select id="pf-esic" name="pf_esic" required defaultValue=""><option value="" disabled>Select option</option><option>Yes</option><option>No</option></select><span className="error" /></div>
              <div className="field"><label htmlFor="category">Category *</label><select id="category" name="category" required defaultValue=""><option value="" disabled>Select category</option><option>Construction</option><option>Electrical</option><option>Mechanical</option><option>Plumbing</option><option>Interior &amp; Furnishing</option><option>Other</option></select><span className="error" /></div>
              <div className="field"><label htmlFor="subcategory">Sub-category *</label><input id="subcategory" name="subcategory" type="text" placeholder="Enter sub-category" required /><span className="error" /></div>
              <div className="field"><label htmlFor="register-password">Password *</label><PasswordField id="register-password" name="password" placeholder="At least 8 characters" /><span className="error" /></div>
              <div className="field range-field"><label htmlFor="work-range">Range of work: <strong id="range-value">{range} km</strong> *</label><input id="work-range" name="work_range" type="range" min="5" max="200" step="5" value={range} onChange={(event) => setRange(Number(event.target.value))} required /><span className="error" /></div>
            </div>
            <label className="check-row terms"><input type="checkbox" name="terms" required /><span className="custom-check" /><span>I agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a></span></label>
            <button className="submit-button" type="submit">{submitted ? "Registration submitted ✓" : <>Create account <span aria-hidden="true">→</span></>}</button>
          </form>
        </div>
        <footer className="form-footer"><span>Copyright © 2026 Constructionsetu</span><Link href="/">Back to log in</Link></footer>
      </section>
      <BrandPanel />
    </main>
  );
}
