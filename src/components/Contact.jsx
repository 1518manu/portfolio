import { useState } from "react";
import { CONTACT, PROFILE } from "../constants";

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    enquiryType: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(CONTACT.email);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "A valid email address is required.";
    }
    if (!formData.subject.trim()) nextErrors.subject = "Subject is required.";
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please provide a message of at least 10 characters.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: "CHRONOS Portfolio",
          name: formData.fullName,
          email: formData.email,
          enquiry_type: formData.enquiryType,
          subject: `[${formData.enquiryType}] ${formData.subject}`,
          message: formData.message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setFormData({
          fullName: "",
          email: "",
          enquiryType: "Job Opportunity",
          subject: "",
          message: "",
        });
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Unable to send your enquiry. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or email directly.");
    }
  };

  return (
    <div className="relative flex flex-col w-full">
      {/* Subtle Background Section Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold text-[120px] md:text-[180px] leading-none absolute -top-6 right-0 opacity-[0.34]"
        style={{ color: "var(--text-primary)" }}
      >
        06
      </span>

      {/* Header */}
      <section className="flex flex-col gap-3 pb-10">
        <div className="flex items-center justify-between">
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-secondary)" }}
          >
            06 / 06 — THE NEXT MOMENT
          </span>

        </div>
        <h1
          className="font-display text-[36px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.025em]"
          style={{ color: "var(--text-primary)" }}
        >
          Let&apos;s Make Time Count.
        </h1>
        <p className="font-body text-[17px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
          Great ideas begin with a conversation.
        </p>
      </section>

      {/* Two-Column Composition (40% Info / 60% Form) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Information (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div
            className="border p-6 flex flex-col gap-6"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-subtle)",
            }}
          >
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                EMAIL
              </span>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-body text-[15px] hover:underline truncate min-w-0"
                  style={{ color: "var(--text-primary)" }}
                >
                  {CONTACT.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[36px] px-3 border font-mono text-[10px] tracking-[0.14em] uppercase flex items-center gap-1.5 shrink-0 transition-colors"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-primary)",
                  }}
                >
                  <span className="material-symbols-outlined text-[14px]">content_copy</span>
                  <span>{copied ? "COPIED" : "COPY EMAIL"}</span>
                </button>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                PHONE / WHATSAPP
              </span>
              <a
                href={`tel:${CONTACT.phoneNo}`}
                className="font-body text-[15px] hover:underline"
                style={{ color: "var(--text-primary)" }}
              >
                {CONTACT.phoneDisplay}
              </a>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                LOCATION
              </span>
              <span className="font-body text-[15px]" style={{ color: "var(--text-primary)" }}>
                {CONTACT.address}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase" style={{ color: "var(--text-muted)" }}>
                {CONTACT.shortLocation.toUpperCase()} · REMOTE / ON-SITE
              </span>
            </div>

            {/* Social Profiles */}
            <div className="flex flex-col gap-2 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                SOCIAL PROFILES
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CONTACT.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] border px-4 py-2.5 flex items-center justify-between group transition-colors hover:opacity-80"
                    style={{
                      backgroundColor: "var(--bg-main)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <span className="font-mono text-[11px] tracking-[0.12em] uppercase" style={{ color: "var(--text-primary)" }}>
                      {s.label}
                    </span>
                    <span className="material-symbols-outlined text-[15px]" style={{ color: "var(--text-secondary)" }}>
                      arrow_outward
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Location Map Frame */}
          <div
            className="border p-2 flex flex-col gap-1.5"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="w-full h-40 overflow-hidden grayscale contrast-125 opacity-85 hover:opacity-100 transition-opacity">
              <iframe
                title="TKM College of Engineering Location"
                src={CONTACT.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
              />
            </div>
            <div className="flex items-center justify-between px-1">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                {CONTACT.coordinates}
              </span>

            </div>
          </div>
        </div>

        {/* Enquiry Form (7 cols) */}
        <div
          className="lg:col-span-7 border p-6 md:p-8"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="full-name"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase"
                  style={{ color: "var(--text-secondary)" }}
                >
                  FULL NAME
                </label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Your name"
                  aria-invalid={!!errors.fullName}
                  className="w-full h-[46px] px-4 border font-body text-[15px] focus:outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--bg-content)",
                    borderColor: errors.fullName ? "var(--text-primary)" : "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
                {errors.fullName && (
                  <span className="font-mono text-[11px]" style={{ color: "var(--text-primary)" }}>
                    ! {errors.fullName}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email-address"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase"
                  style={{ color: "var(--text-secondary)" }}
                >
                  EMAIL ADDRESS
                </label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@domain.com"
                  aria-invalid={!!errors.email}
                  className="w-full h-[46px] px-4 border font-body text-[15px] focus:outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--bg-content)",
                    borderColor: errors.email ? "var(--text-primary)" : "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
                {errors.email && (
                  <span className="font-mono text-[11px]" style={{ color: "var(--text-primary)" }}>
                    ! {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="enquiry-type"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase"
                  style={{ color: "var(--text-secondary)" }}
                >
                  ENQUIRY TYPE
                </label>
                <input
                  id="enquiry-type"
                  name="enquiryType"
                  type="text"
                  value={formData.enquiryType}
                  onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                  placeholder="e.g. Freelance, Collaboration"
                  className="w-full h-[46px] px-4 border font-body text-[15px] focus:outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--bg-content)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="subject"
                  className="font-mono text-[11px] tracking-[0.14em] uppercase"
                  style={{ color: "var(--text-secondary)" }}
                >
                  SUBJECT
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Role or project topic"
                  aria-invalid={!!errors.subject}
                  className="w-full h-[46px] px-4 border font-body text-[15px] focus:outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--bg-content)",
                    borderColor: errors.subject ? "var(--text-primary)" : "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
                {errors.subject && (
                  <span className="font-mono text-[11px]" style={{ color: "var(--text-primary)" }}>
                    ! {errors.subject}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="font-mono text-[11px] tracking-[0.14em] uppercase"
                style={{ color: "var(--text-secondary)" }}
              >
                MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share details about your project, role, or how we can collaborate..."
                aria-invalid={!!errors.message}
                className="w-full min-h-[140px] p-4 border font-body text-[15px] resize-none focus:outline-none transition-colors"
                style={{
                  backgroundColor: "var(--bg-content)",
                  borderColor: errors.message ? "var(--text-primary)" : "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              />
              {errors.message && (
                <span className="font-mono text-[11px]" style={{ color: "var(--text-primary)" }}>
                  ! {errors.message}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="min-h-[46px] px-8 py-3 font-mono text-[12px] tracking-[0.12em] uppercase transition-opacity hover:opacity-85 flex items-center justify-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: "var(--text-primary)",
                  color: "var(--bg-main)",
                }}
              >
                <span>{status === "submitting" ? "SENDING..." : "SEND ENQUIRY"}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
              <p className="font-body text-[12px]" style={{ color: "var(--text-muted)" }}>
                Your information will only be used to respond to your enquiry.
              </p>
            </div>

            {status === "success" && (
              <div
                className="border p-4 flex items-center justify-between gap-3"
                style={{
                  backgroundColor: "var(--bg-content)",
                  borderColor: "var(--border-strong)",
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px]" style={{ color: "var(--text-primary)" }}>
                    check_circle
                  </span>
                  <span className="font-body text-[13px]" style={{ color: "var(--text-primary)" }}>
                    Your enquiry has been sent successfully to {CONTACT.email}.
                  </span>
                </div>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="border p-4 flex items-center justify-between gap-3"
                style={{
                  backgroundColor: "var(--bg-content)",
                  borderColor: "var(--text-primary)",
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[18px]" style={{ color: "var(--text-primary)" }}>
                    error
                  </span>
                  <span className="font-body text-[13px]" style={{ color: "var(--text-primary)" }}>
                    {errorMsg}
                  </span>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
