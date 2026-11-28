import { useState } from "react";
import {
  Box,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  Flame,
  GitCommitHorizontal,
  Globe,
  HardDrive,
  Info,
  Layers,
  Network,
  RefreshCw,
  Send,
  Terminal,
  Triangle,
  Zap,
} from "lucide-react";
import { CURRENTLY_LEARNING, TECH_CATEGORIES } from "../constants";

const TECH_ICON_MAP = {
  terminal: Terminal,
  javascript: Braces,
  coffee: Coffee,
  database: Database,
  deployed_code: Cpu,
  layers: Layers,
  html: Code2,
  css: Globe,
  storage: HardDrive,
  bolt: Zap,
  local_fire_department: Flame,
  api: Globe,
  send: Send,
  commit: GitCommitHorizontal,
  code: Code2,
  sync: RefreshCw,
  deployed_code_account: Box,
  hub: Network,
  change_history: Triangle,
};

function TechIcon({ name }) {
  const Icon = TECH_ICON_MAP[name] || Code2;
  return <Icon size={16} strokeWidth={1.75} aria-hidden="true" />;
}

const FILTER_TABS = [
  { id: "all", label: "ALL" },
  { id: "languages", label: "LANGUAGES" },
  { id: "web", label: "WEB" },
  { id: "databases", label: "DATABASES & APIS" },
  { id: "devops", label: "CLOUD & DEVOPS" },
];

export default function Tech() {
  const [filter, setFilter] = useState("all");
  const [activeTech, setActiveTech] = useState(null);

  const visibleCategories =
    filter === "all"
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === filter);

  const totalCount = TECH_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div className="relative flex flex-col w-full">
      {/* Subtle Background Section Number */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold text-[120px] md:text-[180px] leading-none absolute -top-6 right-0 opacity-[0.34]"
        style={{ color: "var(--text-primary)" }}
      >
        02
      </span>

      {/* Header */}
      <div className="flex flex-col gap-3 mb-8">
        <div className="flex items-center justify-between">
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-secondary)" }}
          >
            02 / 06 — TOOLS OF MY CRAFT
          </span>

        </div>
        <h1
          className="font-display text-[36px] md:text-[56px] font-medium leading-[1.1] tracking-[-0.025em]"
          style={{ color: "var(--text-primary)" }}
        >
          Tools of My Craft.
        </h1>
        <p
          className="font-body text-[15px] leading-[1.6] max-w-[65ch]"
          style={{ color: "var(--text-secondary)" }}
        >
          A curated inventory of programming languages, frontend frameworks, databases, and tools. Hover, focus, or tap any instrument to inspect familiarity and project context.
        </p>
      </div>

      {/* Minimal Filter Bar */}
      <div
        aria-label="Technology categories"
        role="tablist"
        className="flex flex-wrap items-center gap-1.5 pb-5 mb-8 border-b"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        {FILTER_TABS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab.id)}
              className="min-h-[38px] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors"
              style={{
                backgroundColor: isActive ? "var(--text-primary)" : "transparent",
                color: isActive ? "var(--bg-main)" : "var(--text-secondary)",
                fontWeight: isActive ? 500 : 400,
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Lightweight Contextual Info Panel (Non-blocking, updates on hover/focus/tap) */}
      <div
        className="mb-8 border p-4 min-h-[76px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
        style={{
          backgroundColor: "var(--bg-secondary)",
          borderColor: activeTech ? "var(--border-strong)" : "var(--border-subtle)",
        }}
        aria-live="polite"
      >
        {activeTech ? (
          <>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="font-headline text-[16px] font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activeTech.name}
                </span>
                <span
                  className="font-mono text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 border"
                  style={{
                    borderColor: "var(--border-strong)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {activeTech.familiarity}
                </span>
              </div>
              <p className="font-body text-[13px]" style={{ color: "var(--text-secondary)" }}>
                {activeTech.description}
              </p>
            </div>
            <div className="flex flex-col sm:items-end gap-1 shrink-0">
              <span
                className="font-mono text-[10px] tracking-[0.12em] uppercase"
                style={{ color: "var(--text-muted)" }}
              >
                CONTEXT
              </span>
              <span className="font-mono text-[11px]" style={{ color: "var(--text-primary)" }}>
                {activeTech.projects.join(" · ")}
              </span>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Info size={16} strokeWidth={1.75} style={{ color: "var(--text-muted)" }} aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase" style={{ color: "var(--text-muted)" }}>
              SELECT OR HOVER A TECHNOLOGY BADGE TO VIEW FAMILIARITY &amp; PROJECT USAGE
            </span>
          </div>
        )}
      </div>

      {/* Categorized Badge Collection */}
      <div className="flex flex-col gap-10">
        {visibleCategories.map((category) => (
          <section key={category.id} className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2
                className="font-mono text-[13px] font-medium tracking-[0.12em] uppercase"
                style={{ color: "var(--text-primary)" }}
              >
                {category.index} / {category.title}
              </h2>
              <span
                className="font-mono text-[11px] tracking-[0.14em]"
                style={{ color: "var(--text-muted)" }}
              >
                {String(category.items.length).padStart(2, "0")} ITEMS
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {category.items.map((item) => {
                const isSelected = activeTech?.name === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setActiveTech(item)}
                    onFocus={() => setActiveTech(item)}
                    onClick={() => setActiveTech(item)}
                    className="h-[44px] px-4 border rounded-[4px] flex items-center gap-2.5 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2"
                    style={{
                      backgroundColor: isSelected ? "var(--bg-elevated)" : "var(--bg-secondary)",
                      borderColor: isSelected ? "var(--text-primary)" : "var(--border-subtle)",
                      color: isSelected ? "var(--text-primary)" : "var(--text-secondary)",
                    }}
                  >
                    <TechIcon name={item.icon} />
                    <span
                      className="font-body text-[13px] font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Currently Learning Subsection */}
      <div
        className="mt-12 pt-8 border-t flex flex-col gap-4"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="flex items-center justify-between">
          <span
            className="font-mono text-[12px] tracking-[0.12em] uppercase"
            style={{ color: "var(--text-secondary)" }}
          >
            CURRENTLY LEARNING // IN_PROGRESS
          </span>
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            CONTINUOUS GROWTH
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CURRENTLY_LEARNING.map((item) => (
            <div
              key={item.name}
              className="p-4 border rounded-[4px] flex flex-col gap-2"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-[16px] font-medium" style={{ color: "var(--text-primary)" }}>
                  {item.name}
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em]" style={{ color: "var(--text-muted)" }}>
                  {item.domain}
                </span>
              </div>
              <p className="font-body text-[13px] leading-[1.5]" style={{ color: "var(--text-secondary)" }}>
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
