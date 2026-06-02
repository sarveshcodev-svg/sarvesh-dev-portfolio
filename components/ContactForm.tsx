"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const ref = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const validate = (field?: keyof FormData): FormErrors => {
    const errs: FormErrors = {};

    if ((!field || field === "name") && form.name.trim().length < 2) {
      errs.name = "Name's too short.";
    }

    if (!field || field === "email") {
      if (!form.email.trim()) {
        errs.email = "Need an email to reply to.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errs.email = "That doesn't look like an email.";
      }
    }

    if ((!field || field === "message") && form.message.trim().length < 10) {
      errs.message = "Say a little more — 10 characters at least.";
    }

    return errs;
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validate(field);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear error on type if field was touched
    if (touched[field]) {
      const fieldErrors = validate(field);
      setErrors((prev) => ({
        ...prev,
        [field]: value.length > 0 ? fieldErrors[field] : prev[field],
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allErrors = validate();
    setErrors(allErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(allErrors).length === 0) {
      // Open mailto with pre-filled content
      const subject = encodeURIComponent(`Hey from ${form.name}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name}\n${form.email}`
      );
      window.location.href = `mailto:ss7042392@gmail.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-base text-foreground/80">
          Your email client should have opened. If it didn&apos;t, just email me
          directly at{" "}
          <a
            href="mailto:ss7042392@gmail.com"
            className="border-b border-foreground/20 hover:border-foreground/50 transition-colors duration-200"
          >
            ss7042392@gmail.com
          </a>
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ name: "", email: "", message: "" });
            setTouched({});
            setErrors({});
          }}
          className="mt-6 text-xs text-muted/40 hover:text-muted transition-colors duration-200"
        >
          ← send another
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      ref={ref}
      onSubmit={handleSubmit}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="max-w-lg"
      noValidate
    >
      <div className="form-group">
        <label htmlFor="contact-name" className="form-label">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          className="form-input"
          placeholder="What should I call you?"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          onBlur={() => handleBlur("name")}
          autoComplete="name"
        />
        <p className={`form-error ${touched.name && errors.name ? "visible" : ""}`}>
          {errors.name || "\u00A0"}
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="contact-email" className="form-label">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          className="form-input"
          placeholder="your@email.com"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          autoComplete="email"
        />
        <p className={`form-error ${touched.email && errors.email ? "visible" : ""}`}>
          {errors.email || "\u00A0"}
        </p>
      </div>

      <div className="form-group">
        <label htmlFor="contact-message" className="form-label">
          Message
        </label>
        <textarea
          id="contact-message"
          className="form-input form-textarea"
          placeholder="What's on your mind?"
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          rows={4}
        />
        <p
          className={`form-error ${touched.message && errors.message ? "visible" : ""}`}
        >
          {errors.message || "\u00A0"}
        </p>
      </div>

      <button type="submit" className="form-button">
        Send it
      </button>
    </motion.form>
  );
}
