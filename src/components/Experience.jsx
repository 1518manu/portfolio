import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Terminal } from "lucide-react";
import { EXPERIENCE } from "../constants";

export default function Experience() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [pinnedIdx, setPinnedIdx] = useState(0); // Default first entry visible/pinned or interactive
  const [mobileExpanded, setMobileExpanded] = useState({});

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setPinnedIdx(null);
        setHoveredIdx(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleMobile = (idx) => {
    setMobileExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="relative flex flex-col w-full">
      {/* Subtle Background Section Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold text-[120px] md:text-[180px] leading-none absolute -top-6 right-0 opacity-[0.34]"
        style={{ color: "var(--text-primary)" }}
      >
        04
      </span>

      {/* Header */}
      <header className="flex flex-col gap-2 mb-10">
        <div className="flex items-center gap-4">
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-secondary)" }}
          >
            04 / 06 — THE PROFESSIONAL JOURNEY
          </span>
        </div>
        <h1
          className="font-display text-[36px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.025em]"
          style={{ color: "var(--text-primary)" }}
        >
          Professional Journey.
        </h1>
        <p className="font-body text-[15px] leading-[1.6] max-w-[65ch]" style={{ color: "var(--text-secondary)" }}>
          Hover, focus, or click any milestone to inspect the tools and technologies used in the opposite lane.
        </p>
      </header>

      {/* Centered Alternating Timeline */}
      <section className="relative w-full py-4">
        {/* Desktop Center Spine */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{ backgroundColor: "var(--border-subtle)" }}
        />

        {/* Mobile Left Spine */}
        <div
          className="md:hidden absolute left-[11px] top-0 bottom-0 w-px"
          style={{ backgroundColor: "var(--border-subtle)" }}
        />

        <div className="flex flex-col gap-12 md:gap-16">
          {EXPERIENCE.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            const isPanelVisible = hoveredIdx === idx || pinnedIdx === idx;
            const isMobileOpen = !!mobileExpanded[idx];

            const entryCard = (
              <article
                tabIndex={0}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                onFocus={() => setHoveredIdx(idx)}
                onClick={() => setPinnedIdx((prev) => (prev === idx ? null : idx))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPinnedIdx((prev) => (prev === idx ? null : idx));
                  }
                }}
                className="border p-6 transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2"
                style={{
                  backgroundColor: isPanelVisible ? "var(--bg-elevated)" : "var(--bg-secondary)",
                  borderColor: isPanelVisible ? "var(--border-strong)" : "var(--border-subtle)",
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="font-mono text-[11px] tracking-[0.14em] uppercase"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {exp.index}
                  </span>
                  <span
                    className="font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 border"
                    style={{
                      backgroundColor: "var(--bg-main)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {exp.type}
                  </span>
                </div>

                <h2
                  className="font-headline text-[20px] md:text-[22px] font-medium leading-[1.3] mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {exp.role}
                </h2>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-4">
                  <span
                    className="font-mono text-[12px] tracking-[0.1em] uppercase"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {exp.organization}
                  </span>
                  <span style={{ color: "var(--text-muted)" }}>·</span>
                  <span
                    className="font-mono text-[11px] tracking-[0.12em] uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {exp.period}
                  </span>
                </div>

                <p
                  className="font-body text-[14px] leading-[1.6] mb-4"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {exp.summary}
                </p>

                <div
                  className="flex items-center justify-between pt-3 border-t"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <span
                    className="font-mono text-[11px] tracking-[0.14em] uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {exp.location}
                  </span>
                  <span
                    className="font-mono text-[10px] tracking-[0.14em] uppercase flex items-center gap-1.5"
                    style={{ color: exp.active ? "var(--text-primary)" : "var(--text-muted)" }}
                  >
                    {exp.active ? "ACTIVE" : "ONGOING"}
                    {exp.active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full inline-block"
                        style={{ backgroundColor: "var(--text-primary)" }}
                      />
                    )}
                  </span>
                </div>

                {/* Mobile Expandable Tools Used Action */}
                <div className="md:hidden mt-4 pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMobile(idx);
                    }}
                    className="w-full min-h-[40px] flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase"
                    style={{ color: "var(--text-primary)" }}
                    aria-expanded={isMobileOpen}
                  >
                    <span>TOOLS USED ({exp.tools.length})</span>
                    {isMobileOpen ? (
                      <ChevronUp size={17} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={17} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                  {isMobileOpen && (
                    <div className="pt-3 flex flex-wrap gap-2">
                      {exp.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 border font-mono text-[11px] uppercase"
                          style={{
                            backgroundColor: "var(--bg-main)",
                            borderColor: "var(--border-subtle)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );

            // Mandatory Desktop Opposite-Lane Contextual Technology Panel
            const oppositeToolsPanel = (
              <aside
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                aria-hidden={!isPanelVisible}
                className="hidden md:block border p-5 transition-all duration-200"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-strong)",
                  opacity: isPanelVisible ? 1 : 0,
                  transform: isPanelVisible
                    ? "translateX(0px)"
                    : isLeft
                      ? "translateX(-8px)"
                      : "translateX(8px)",
                  pointerEvents: isPanelVisible ? "auto" : "none",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="font-mono text-[11px] tracking-[0.14em] uppercase"
                    style={{ color: "var(--text-primary)" }}
                  >
                    TOOLS &amp; TECHNOLOGIES
                  </span>
                  <Terminal size={15} strokeWidth={1.75} style={{ color: "var(--text-muted)" }} aria-hidden="true" />
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 border font-mono text-[11px] tracking-[0.08em] uppercase"
                      style={{
                        backgroundColor: "var(--bg-main)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t flex flex-col gap-1.5" style={{ borderColor: "var(--border-subtle)" }}>
                  <span
                    className="font-mono text-[10px] tracking-[0.14em] uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    KEY CONTRIBUTIONS
                  </span>
                  {exp.contributions.map((c) => (
                    <p key={c} className="font-body text-[13px] leading-[1.5]" style={{ color: "var(--text-secondary)" }}>
                      — {c}
                    </p>
                  ))}
                </div>
              </aside>
            );

            const desktopDot = (
              <div className="hidden md:flex flex-col items-center justify-start pt-6 relative">
                <div
                  className="w-3.5 h-3.5 rounded-full flex items-center justify-center z-10 transition-transform duration-200"
                  style={{
                    backgroundColor: isPanelVisible || exp.active ? "var(--text-primary)" : "var(--bg-secondary)",
                    border: "1.5px solid var(--text-primary)",
                    boxShadow: "0 0 0 4px var(--bg-content)",
                    transform: isPanelVisible ? "scale(1.15)" : "scale(1)",
                  }}
                />
              </div>
            );

            const mobileDot = (
              <div className="md:hidden flex items-start pt-6 pr-4 shrink-0">
                <div
                  className="w-2.5 h-2.5 rounded-full ml-[7px] z-10"
                  style={{
                    backgroundColor: "var(--text-primary)",
                    boxShadow: "0 0 0 4px var(--bg-content)",
                  }}
                />
              </div>
            );

            return (
              <div key={exp.index} className="flex md:grid md:grid-cols-[46%_8%_46%] items-start gap-y-4">
                {mobileDot}
                {isLeft ? (
                  <>
                    <div className="flex-1 md:flex-none">{entryCard}</div>
                    {desktopDot}
                    {oppositeToolsPanel}
                  </>
                ) : (
                  <>
                    {oppositeToolsPanel}
                    {desktopDot}
                    <div className="flex-1 md:flex-none">{entryCard}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
