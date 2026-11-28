import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../constants";

export default function Projects({ selectedSlug, onSelectProject, onBackToTimeline, scrollRef }) {
  const [sortNewest, setSortNewest] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0.35);

  // Scroll-synchronized progress line along the timeline axis
  useEffect(() => {
    const el = scrollRef?.current;
    if (!el || selectedSlug) return;
    const handleScroll = () => {
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) {
        setScrollProgress(1);
      } else {
        const ratio = Math.min(1, Math.max(0.25, 0.25 + (el.scrollTop / maxScroll) * 0.75));
        setScrollProgress(ratio);
      }
    };
    handleScroll();
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [scrollRef, selectedSlug]);

  // If a project is selected, render the full Project Detail View inside the right panel
  if (selectedSlug) {
    const idx = PROJECTS.findIndex((p) => p.slug === selectedSlug);
    const project = PROJECTS[idx] || PROJECTS[0];
    const prevProj = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];

    return (
      <ProjectDetailView
        project={project}
        prevProject={prevProj}
        nextProject={nextProj}
        onSelectProject={onSelectProject}
        onBack={onBackToTimeline}
      />
    );
  }

  const sorted = sortNewest ? [...PROJECTS] : [...PROJECTS].reverse();

  return (
    <div className="relative flex flex-col w-full">
      {/* Subtle Background Section Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold text-[120px] md:text-[180px] leading-none absolute -top-6 right-0 opacity-[0.34]"
        style={{ color: "var(--text-primary)" }}
      >
        03
      </span>

      {/* Section Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full inline-block shrink-0"
              style={{ backgroundColor: "var(--text-primary)" }}
            />
            <span
              className="font-mono text-[11px] tracking-[0.14em] uppercase"
              style={{ color: "var(--text-secondary)" }}
            >
              03 / 06 — BUILT OVER TIME
            </span>
          </div>
          <h1
            className="font-display text-[36px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.025em]"
            style={{ color: "var(--text-primary)" }}
          >
            Built Over Time.
          </h1>
          <p className="font-body text-[15px] leading-[1.65] max-w-[64ch]" style={{ color: "var(--text-secondary)" }}>
            A chronological archive spanning full-stack web platforms, Supabase and Firebase integrations, and AI-driven neuroimaging research with Graph Neural Networks. Every milestone marks a step from foundational interfaces to live production systems—select any entry to inspect its architecture, modules, and technical decisions.
          </p>
          <span
            className="font-mono text-[10px] tracking-[0.14em] uppercase pt-1"
            style={{ color: "var(--text-muted)" }}
          >
            {String(PROJECTS.length).padStart(2, "0")} MILESTONES · FULL STACK · AI &amp; RESEARCH · LIVE DEPLOYMENTS
          </span>
        </div>

        {/* Sort Toggle */}
        <div
          className="flex items-center border p-1 self-start md:self-auto"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <button
            type="button"
            onClick={() => setSortNewest(true)}
            className="min-h-[36px] px-4 py-1 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors"
            style={{
              backgroundColor: sortNewest ? "var(--text-primary)" : "transparent",
              color: sortNewest ? "var(--bg-main)" : "var(--text-secondary)",
              fontWeight: sortNewest ? 500 : 400,
            }}
          >
            Newest First
          </button>
          <button
            type="button"
            onClick={() => setSortNewest(false)}
            className="min-h-[36px] px-4 py-1 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors"
            style={{
              backgroundColor: !sortNewest ? "var(--text-primary)" : "transparent",
              color: !sortNewest ? "var(--bg-main)" : "var(--text-secondary)",
              fontWeight: !sortNewest ? 500 : 400,
            }}
          >
            Oldest First
          </button>
        </div>
      </section>

      {/* Alternating Timeline (Desktop 46% / 8% / 46%, Mobile single-lane left axis) */}
      <section className="relative w-full py-6">
        {/* Desktop Centre Spine */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1px]"
          style={{ backgroundColor: "var(--border-subtle)" }}
        >
          <div
            className="w-full transition-all duration-150"
            style={{
              height: `${Math.round(scrollProgress * 100)}%`,
              backgroundColor: "var(--text-primary)",
            }}
          />
        </div>

        {/* Mobile Left Spine */}
        <div
          className="md:hidden absolute left-[11px] top-0 bottom-0 w-[1px]"
          style={{ backgroundColor: "var(--border-subtle)" }}
        />

        <div className="flex flex-col gap-12 md:gap-16">
          {sorted.map((project, i) => {
            const isLeft = i % 2 === 0;
            const displayIndex = sortNewest
              ? project.index
              : String(PROJECTS.length - i).padStart(2, "0");

            const card = (
              <div
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project.slug)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project.slug);
                  }
                }}
                className="w-full border p-6 transition-colors duration-200 flex flex-col justify-between gap-4 group cursor-pointer focus-visible:outline focus-visible:outline-2"
                style={{
                  backgroundColor: "var(--bg-secondary)",
                  borderColor: "var(--border-subtle)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--bg-elevated)";
                  e.currentTarget.style.borderColor = "var(--border-strong)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--bg-secondary)";
                  e.currentTarget.style.borderColor = "var(--border-subtle)";
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[11px] tracking-[0.14em] uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {displayIndex} · {project.period.toUpperCase()}
                  </span>
                  <span
                    className="px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase border"
                    style={{
                      backgroundColor: "var(--bg-main)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h2
                    className="font-headline text-[22px] font-medium leading-[1.3] tracking-[-0.01em] group-hover:translate-x-1 transition-transform duration-200"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.name}
                  </h2>
                  <p className="font-body text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
                    {project.shortDesc}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between gap-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span>VIEW PROJECT</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                  <span
                    className="font-mono text-[10px] tracking-[0.12em] uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>
            );

            const desktopNode = (
              <div className="hidden md:flex w-[8%] items-center justify-center relative">
                <div
                  className="w-3 h-3 rounded-full z-10"
                  style={{
                    backgroundColor: "var(--text-primary)",
                    boxShadow: "0 0 0 4px var(--bg-content)",
                  }}
                />
              </div>
            );

            const mobileNode = (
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

            const spacer = <div className="hidden md:block w-[46%]" />;

            return (
              <article key={project.slug} className="flex flex-row items-stretch w-full">
                {mobileNode}
                {isLeft ? (
                  <>
                    <div className="flex-1 md:flex-none md:w-[46%] flex justify-end">{card}</div>
                    {desktopNode}
                    {spacer}
                  </>
                ) : (
                  <>
                    {spacer}
                    {desktopNode}
                    <div className="flex-1 md:flex-none md:w-[46%] flex justify-start">{card}</div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function ProjectDetailView({ project, prevProject, nextProject, onSelectProject, onBack }) {
  return (
    <div className="flex flex-col w-full gap-10">
      {/* Sticky Back to Projects Action */}
      <div
        className="sticky top-0 z-20 py-3 -mx-2 px-2 border-b flex items-center justify-between gap-4"
        style={{
          backgroundColor: "var(--bg-content)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.12em] uppercase hover:opacity-75 transition-opacity"
          style={{ color: "var(--text-primary)" }}
        >
          <span>←</span>
          <span>BACK TO PROJECTS</span>
        </button>

        <div className="flex items-center gap-3">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 border font-mono text-[11px] tracking-[0.12em] uppercase inline-flex items-center gap-1.5"
              style={{
                backgroundColor: "var(--text-primary)",
                color: "var(--bg-main)",
                borderColor: "var(--text-primary)",
              }}
            >
              <span>LIVE DEMO</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            PROJECT {project.index} // {project.category.toUpperCase()}
          </span>
          <span
            className="px-2 py-0.5 border font-mono text-[10px] tracking-[0.14em] uppercase"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
          >
            {project.status}
          </span>
        </div>

        <h1
          className="font-display text-[34px] md:text-[48px] font-medium leading-[1.12] tracking-[-0.02em]"
          style={{ color: "var(--text-primary)" }}
        >
          {project.name}
        </h1>

        <p
          className="font-body text-[16px] leading-[1.65] max-w-[65ch]"
          style={{ color: "var(--text-secondary)" }}
        >
          {project.shortDesc}
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 border font-mono text-[11px]"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </header>

      {/* Problem & Objectives */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          className="p-6 border flex flex-col gap-3"
          style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}
        >
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            01 // PROBLEM STATEMENT
          </span>
          <p className="font-body text-[14px] leading-[1.6]" style={{ color: "var(--text-secondary)" }}>
            {project.problem}
          </p>
        </div>

        <div
          className="p-6 border flex flex-col gap-3"
          style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}
        >
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            02 // PROJECT OBJECTIVES
          </span>
          <ul className="flex flex-col gap-2 list-disc pl-4">
            {project.objectives.map((obj) => (
              <li key={obj} className="font-body text-[14px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
                {obj}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Monochromatic Technical Architecture Diagram */}
      <section
        className="p-6 border flex flex-col gap-4"
        style={{ backgroundColor: "var(--bg-secondary)", borderColor: "var(--border-subtle)" }}
      >
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
          03 // SYSTEM ARCHITECTURE
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {project.architecture.nodes.map((node, i) => (
            <div key={node.id} className="flex items-center gap-3">
              <div
                className="flex-1 p-4 border flex flex-col gap-1"
                style={{ backgroundColor: "var(--bg-content)", borderColor: "var(--border-strong)" }}
              >
                <span className="font-mono text-[10px] tracking-[0.14em]" style={{ color: "var(--text-muted)" }}>
                  NODE {node.id}
                </span>
                <span className="font-headline text-[15px] font-medium" style={{ color: "var(--text-primary)" }}>
                  {node.title}
                </span>
                <span className="font-body text-[12px]" style={{ color: "var(--text-secondary)" }}>
                  {node.sub}
                </span>
              </div>
              {i < project.architecture.nodes.length - 1 && (
                <span className="hidden md:inline font-mono text-[14px]" style={{ color: "var(--text-muted)" }}>
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Modules & Responsibilities */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border flex flex-col gap-3" style={{ borderColor: "var(--border-subtle)" }}>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            04 // CORE MODULES
          </span>
          <ul className="flex flex-col gap-2">
            {project.modules.map((m) => (
              <li key={m} className="font-body text-[14px] flex items-start gap-2" style={{ color: "var(--text-secondary)" }}>
                <span style={{ color: "var(--text-muted)" }}>—</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 border flex flex-col gap-3" style={{ borderColor: "var(--border-subtle)" }}>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            05 // RESPONSIBILITIES &amp; DECISIONS
          </span>
          <ul className="flex flex-col gap-2">
            {[...project.responsibilities, ...project.decisions].map((r) => (
              <li key={r} className="font-body text-[14px] flex items-start gap-2" style={{ color: "var(--text-secondary)" }}>
                <span style={{ color: "var(--text-muted)" }}>—</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Challenges, Lessons, Future */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 border flex flex-col gap-2" style={{ borderColor: "var(--border-subtle)" }}>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            CHALLENGES &amp; SOLUTIONS
          </span>
          <p className="font-body text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
            {project.challenges[0]}
          </p>
        </div>
        <div className="p-5 border flex flex-col gap-2" style={{ borderColor: "var(--border-subtle)" }}>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            LESSONS LEARNED
          </span>
          <p className="font-body text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
            {project.lessons[0]}
          </p>
        </div>
        <div className="p-5 border flex flex-col gap-2" style={{ borderColor: "var(--border-subtle)" }}>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            FUTURE IMPROVEMENTS
          </span>
          <p className="font-body text-[13px] leading-[1.55]" style={{ color: "var(--text-secondary)" }}>
            {project.future[0]}
          </p>
        </div>
      </section>

      {/* External Links + Previous / Next Project */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="flex items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 border font-mono text-[11px] tracking-[0.12em] uppercase inline-flex items-center gap-1.5"
              style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
            >
              <span>GITHUB</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-4 border font-mono text-[11px] tracking-[0.12em] uppercase inline-flex items-center gap-1.5"
              style={{
                backgroundColor: "var(--text-primary)",
                color: "var(--bg-main)",
                borderColor: "var(--text-primary)",
              }}
            >
              <span>VISIT LIVE SITE</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.slug)}
            className="font-mono text-[11px] tracking-[0.12em] uppercase hover:underline"
            style={{ color: "var(--text-secondary)" }}
          >
            ← PREVIOUS PROJECT
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.slug)}
            className="font-mono text-[11px] tracking-[0.12em] uppercase hover:underline"
            style={{ color: "var(--text-primary)" }}
          >
            NEXT PROJECT →
          </button>
        </div>
      </div>
    </div>
  );
}
