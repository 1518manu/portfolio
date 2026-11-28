import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Eye } from "lucide-react";
import { ABOUT_TEXT, CONTACT, HERO_CONTENT, PROFILE } from "../constants";
import portraitImg from "../assets/boy.png";
import resumePdf from "../assets/Manudev_B_S_SD.pdf";

export default function About({ onNavigate, onOpenResume }) {
  const [utcTime, setUtcTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hrs = String(now.getUTCHours()).padStart(2, "0");
      const mins = String(now.getUTCMinutes()).padStart(2, "0");
      const secs = String(now.getUTCSeconds()).padStart(2, "0");
      setUtcTime(`${hrs}:${mins}:${secs} UTC`);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex flex-col w-full">
      {/* Subtle Background Section Number (3-5% opacity) */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold text-[120px] md:text-[180px] leading-none absolute -top-6 right-0 opacity-[0.34]"
        style={{ color: "var(--text-primary)" }}
      >
        01
      </span>

      <div className="flex flex-col gap-8">
        {/* Section Metadata */}
        <div className="flex items-center justify-between">
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-secondary)" }}
          >
            01 / 06 — ABOUT ME
          </span>
        </div>

        {/* Hero Heading */}
        <div>
          <h1
            className="font-display text-[40px] md:text-[64px] xl:text-[72px] font-medium leading-[1.08] tracking-[-0.025em]"
            style={{ color: "var(--text-primary)" }}
          >
            Hello, I&apos;m{" "}

            {PROFILE.firstName}
          </h1>
          <p
            className="mt-3 font-mono text-[12px] tracking-[0.12em] uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            {PROFILE.tagline}
          </p>
        </div>

        {/* Asymmetrical Two-Column Composition (60% Text / 40% Portrait) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2">
          {/* Text Column (~60% = 7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5 min-w-0">
            <div className="flex flex-col gap-1">
              <h2
                className="font-headline text-[22px] md:text-[26px] font-medium tracking-[0.02em] uppercase"
                style={{ color: "var(--text-primary)" }}
              >
                {PROFILE.name}
              </h2>
              <p className="font-body text-[17px]" style={{ color: "var(--text-secondary)" }}>
                {PROFILE.role}
              </p>
              <p
                className="font-mono text-[11px] tracking-[0.1em] uppercase mt-0.5"
                style={{ color: "var(--text-muted)" }}
              >
                {PROFILE.focus}
              </p>
            </div>

            <p
              className="font-body text-[15px] md:text-[16px] leading-[1.65] max-w-[65ch]"
              style={{ color: "var(--text-secondary)" }}
            >
              {HERO_CONTENT}
            </p>
            {/* Integrated Interests */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className="font-mono text-[10px] tracking-[0.14em] uppercase mr-1"
                style={{ color: "var(--text-muted)" }}
              >
                INTERESTS:
              </span>
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-2.5 py-1 border font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {interest}
                </span>
              ))}
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={resumePdf}
                download="Manudev_B_S_SD.pdf"
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 font-mono text-[12px] tracking-[0.12em] uppercase transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: "var(--text-primary)",
                  color: "var(--bg-main)",
                }}
              >
                <span>DOWNLOAD RESUME</span>
                <ArrowDown size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 border font-mono text-[12px] tracking-[0.12em] uppercase transition-colors hover:opacity-80"
                style={{
                  backgroundColor: "transparent",
                  borderColor: "var(--border-strong)",
                  color: "var(--text-primary)",
                }}
              >
                <span>VIEW RESUME</span>
                <Eye size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 border font-mono text-[12px] tracking-[0.12em] uppercase transition-colors hover:opacity-80"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text-primary)",
                }}
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Social Profiles */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {CONTACT.socials.map((s, idx) => (
                <span key={s.label} className="flex items-center gap-4">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] tracking-[0.14em] uppercase hover:underline inline-flex items-center gap-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  {idx < CONTACT.socials.length - 1 && (
                    <span style={{ color: "var(--border-strong)" }}>/</span>
                  )}
                </span>
              ))}
              <span style={{ color: "var(--border-strong)" }}>/</span>
              <a
                href={`mailto:${CONTACT.email}`}
                className="font-mono text-[11px] tracking-[0.14em] uppercase hover:underline"
                style={{ color: "var(--text-secondary)" }}
              >
                EMAIL
              </a>
            </div>

          </div>

          {/* Portrait Column (~40% = 5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center gap-3">
            <div
              className="w-full max-w-[380px] border-b-2 p-2 overflow-hidden group"
              style={{
                borderColor: "var(--border-strong)",
              }}
            >
              <img
                src={portraitImg}
                alt="Portrait of Manudev B S"
                className="w-full h-full   group-hover:scale-[1.07] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
