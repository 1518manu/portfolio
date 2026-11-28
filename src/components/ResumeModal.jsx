import { useEffect } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { PROFILE } from "../constants";
import resumePdf from "../assets/Manudev_B_S_SD.pdf";

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.78)" }}
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col border"
        style={{
          backgroundColor: "var(--bg-content)",
          borderColor: "var(--border-strong)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className="px-6 py-4 border-b flex items-center justify-between gap-4"
          style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-topbar)" }}
        >
          <div>
            <span
              className="font-mono text-[10px] tracking-[0.14em] uppercase block"
              style={{ color: "var(--text-muted)" }}
            >
              CURRICULUM VITAE // DOSSIER
            </span>
            <h2 className="font-headline text-[18px] font-medium" style={{ color: "var(--text-primary)" }}>
              {PROFILE.name} — {PROFILE.role}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resumePdf}
              download="Manudev_B_S_SD.pdf"
              className="min-h-[38px] px-3 border font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-1.5"
              style={{
                backgroundColor: "var(--text-primary)",
                color: "var(--bg-main)",
                borderColor: "var(--text-primary)",
              }}
            >
              <span>DOWNLOAD PDF</span>
              <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] px-3 border font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-1.5"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--text-primary)",
              }}
            >
              <span>OPEN</span>
              <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="min-w-[38px] min-h-[38px] flex items-center justify-center border"
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
            >
              <X size={17} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Preview */}
        <div className="flex-1 min-h-[65vh] bg-neutral-900">
          <iframe
            title="Manudev B S Resume PDF"
            src={resumePdf}
            className="w-full h-full min-h-[65vh] border-0"
          />
        </div>
      </div>
    </div>
  );
}
