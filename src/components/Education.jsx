import { EDUCATION } from "../constants";

function ArchivalPin() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" style={{ color: "var(--text-muted)" }}>
      <circle cx="10" cy="6" r="3.5" stroke="currentColor" strokeWidth="1.25" />
      <line x1="10" y1="9.5" x2="10" y2="17.5" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="10" cy="6" r="1.2" fill="var(--text-primary)" />
    </svg>
  );
}

export default function Education() {
  const { secondary, undergraduate, supplementary } = EDUCATION;

  return (
    <div className="relative flex flex-col w-full">
      {/* Subtle Background Section Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold text-[120px] md:text-[180px] leading-none absolute -top-6 right-0 opacity-[0.34]"
        style={{ color: "var(--text-primary)" }}
      >
        05
      </span>

      {/* Header */}
      <section className="flex flex-col gap-2 pb-10">
        <div className="flex items-center justify-between">
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-secondary)" }}
          >
            05 / 06 — THE FOUNDATION
          </span>

        </div>
        <h1
          className="font-display text-[36px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.025em]"
          style={{ color: "var(--text-primary)" }}
        >
          Where It All Began.
        </h1>
        <p className="font-body text-[15px] leading-[1.6] max-w-[65ch]" style={{ color: "var(--text-secondary)" }}>
          A monochromatic archival bulletin board documenting formal academic milestones, computer science coursework, and applied engineering systems.
        </p>
      </section>

      {/* Monochromatic Bulletin Board */}
      <section className="flex flex-col gap-6">
        {/* Row 1: Class X & Class XII in two equal columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((item) => (
            <article
              key={item.record}
              className="border rounded-[3px] p-6 md:p-7 flex flex-col justify-between gap-5 transition-colors"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span
                    className="font-mono text-[10px] tracking-[0.14em] uppercase"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.record}
                  </span>
                  <h2
                    className="font-headline text-[24px] font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.title}
                  </h2>
                </div>
                <ArchivalPin />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                    INSTITUTION
                  </span>
                  <span className="font-body text-[15px]" style={{ color: "var(--text-primary)" }}>
                    {item.institution}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                      BOARD
                    </span>
                    <span className="font-body text-[13px]" style={{ color: "var(--text-secondary)" }}>
                      {item.board}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                      YEAR
                    </span>
                    <span className="font-mono text-[11px]" style={{ color: "var(--text-primary)" }}>
                      {item.year}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                      SCORE
                    </span>
                    <span className="font-mono text-[12px] font-medium" style={{ color: "var(--text-primary)" }}>
                      {item.score}
                    </span>
                  </div>
                </div>

                {item.stream && (
                  <div className="pt-3 border-t flex flex-col gap-0.5" style={{ borderColor: "var(--border-subtle)" }}>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                      ACADEMIC STREAM
                    </span>
                    <span className="font-body text-[13px]" style={{ color: "var(--text-secondary)" }}>
                      {item.stream}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                <span className="font-body text-[12px]" style={{ color: "var(--text-muted)" }}>
                  {item.note}
                </span>
                <span
                  className="px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase shrink-0 ml-2 border"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-primary)",
                  }}
                >
                  {item.status}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: B.Tech Wider Feature Record */}
        <article
          className="border rounded-[3px] p-6 md:p-8 flex flex-col gap-6 transition-colors"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--border-strong)",
          }}
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span
                className="font-mono text-[11px] tracking-[0.14em] uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                {undergraduate.record}
              </span>
              <h2
                className="font-headline text-[24px] md:text-[28px] font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {undergraduate.degree}
              </h2>
              <p className="font-body text-[17px]" style={{ color: "var(--text-secondary)" }}>
                {undergraduate.institution}
              </p>
            </div>

            <div className="flex items-center gap-3 self-start">
              <span
                className="px-2.5 py-1 border font-mono text-[11px] tracking-[0.14em] uppercase"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border-strong)",
                  color: "var(--text-primary)",
                }}
              >
                {undergraduate.status}
              </span>
              <ArchivalPin />
            </div>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 border-t border-b"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <div className="flex flex-col gap-1 md:col-span-2">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                UNIVERSITY
              </span>
              <span className="font-body text-[15px]" style={{ color: "var(--text-secondary)" }}>
                {undergraduate.university}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                PERIOD
              </span>
              <span className="font-mono text-[12px] tracking-[0.1em] uppercase" style={{ color: "var(--text-primary)" }}>
                {undergraduate.period}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                CGPA
              </span>
              <span className="font-mono text-[13px] font-medium" style={{ color: "var(--text-primary)" }}>
                {undergraduate.cgpa}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
              RELEVANT COURSEWORK
            </span>
            <div className="flex flex-wrap gap-2">
              {undergraduate.coursework.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1 border font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--bg-main)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
              MAJOR ACADEMIC PROJECTS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {undergraduate.academicProjects.map((proj) => (
                <div
                  key={proj.title}
                  className="p-4 border flex flex-col gap-1.5"
                  style={{
                    backgroundColor: "var(--bg-main)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-[16px] font-medium" style={{ color: "var(--text-primary)" }}>
                      {proj.title}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em]" style={{ color: "var(--text-muted)" }}>
                      {proj.tag}
                    </span>
                  </div>
                  <p className="font-body text-[13px] leading-[1.5]" style={{ color: "var(--text-secondary)" }}>
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Supplementary Archival Records (Certifications & Positions of Responsibility) */}
      <section className="flex flex-col gap-4 pt-10">
        <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "var(--text-secondary)" }}>
            CERTIFICATIONS &amp; POSITIONS OF RESPONSIBILITY
          </span>
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            VERIFIED ARCHIVAL RECORDS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {supplementary.map((rec) => (
            <div
              key={rec.title}
              className="border rounded-[3px] p-5 flex flex-col justify-between gap-3"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                  {rec.type}
                </span>
                <span className="font-mono text-[11px]" style={{ color: "var(--text-primary)" }}>
                  {rec.year}
                </span>
              </div>
              <div>
                <h3 className="font-headline text-[17px] font-medium" style={{ color: "var(--text-primary)" }}>
                  {rec.title}
                </h3>
                <p className="font-body text-[13px] mt-1" style={{ color: "var(--text-secondary)" }}>
                  {rec.detail}
                </p>
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
                {rec.tag}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
