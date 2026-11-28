import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FileText, Moon, Sun } from "lucide-react";
import { PROFILE } from "../constants";

export const CHRONOS_SECTIONS = [
  { id: "about-me", num: "01", label: "ABOUT ME", shortLabel: "ABOUT", angle: 15 },
  { id: "techstack", num: "02", label: "TECHSTACK", shortLabel: "TECHSTACK", angle: 45 },
  { id: "projects", num: "03", label: "PROJECTS", shortLabel: "PROJECTS", angle: 75 },
  { id: "experience", num: "04", label: "EXPERIENCE", shortLabel: "EXP.", angle: 105 },
  { id: "education", num: "05", label: "EDUCATION", shortLabel: "EDU.", angle: 135 },
  { id: "contact", num: "06", label: "CONTACT", shortLabel: "CONTACT", angle: 165 },
];

const VB_W = 490;
const VB_H = 828;
const CX = 0;
const CY = VB_H / 2;
const R = 286;

const toRad = (deg) => (deg * Math.PI) / 180;

function polarPoint(radius, angleDeg) {
  const rad = toRad(angleDeg);
  return {
    x: CX + radius * Math.sin(rad),
    y: CY - radius * Math.cos(rad),
  };
}

function describeArc(radius, startDeg, endDeg) {
  const start = polarPoint(radius, startDeg);
  const end = polarPoint(radius, endDeg);
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const CALIBRATION_TICKS = Array.from({ length: 59 }, (_, i) => (i + 1) * 3);

export default function ChronosShell({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenResume,
  scrollRef,
  children,
}) {
  const current = CHRONOS_SECTIONS.find((s) => s.id === activeSection) || CHRONOS_SECTIONS[0];
  const shouldReduceMotion = useReducedMotion();

  const [hoveredId, setHoveredId] = useState(null);
  const [animatedAngle, setAnimatedAngle] = useState(current.angle);
  const animatedAngleRef = useRef(current.angle);
  const rafRef = useRef(null);
  const navRefs = useRef([]);
  const [localClock, setLocalClock] = useState("");
  const [realTime, setRealTime] = useState({ hour: 0, minute: 0, second: 0 });
  const isWheelingRef = useRef(false);
  const wheelSettleTimerRef = useRef(null);

  useEffect(() => {
    if (isWheelingRef.current) return;

    const startAngle = animatedAngleRef.current;
    const targetAngle = current.angle;
    const delta = targetAngle - startAngle;

    if (Math.abs(delta) < 0.05) {
      animatedAngleRef.current = targetAngle;
      setAnimatedAngle(targetAngle);
      return;
    }

    if (shouldReduceMotion) {
      animatedAngleRef.current = targetAngle;
      setAnimatedAngle(targetAngle);
      return;
    }

    // Distance-aware duration: 360ms for 30° up to 680ms for 150°
    const absDelta = Math.abs(delta);
    const duration = Math.round(360 + ((absDelta - 30) / 120) * 320);
    const startTime = performance.now();

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(t);
      const nextAngle = startAngle + delta * eased;

      animatedAngleRef.current = nextAngle;
      setAnimatedAngle(nextAngle);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        animatedAngleRef.current = targetAngle;
        setAnimatedAngle(targetAngle);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [current.angle, shouldReduceMotion]);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const hrs = now.getHours();
      const mins = now.getMinutes();
      const secs = now.getSeconds();
      setLocalClock(`${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`);
      setRealTime({
        hour: ((hrs % 12) + mins / 60 + secs / 3600) * 30,
        minute: (mins + secs / 60) * 6,
        second: secs * 6,
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const handleMarkerKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % CHRONOS_SECTIONS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + CHRONOS_SECTIONS.length) % CHRONOS_SECTIONS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = CHRONOS_SECTIONS.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      navRefs.current[nextIdx]?.focus();
    }
  };

  const handleWatchWheel = (e) => {
    e.preventDefault();
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    isWheelingRef.current = true;
    const nextAngle = Math.max(15, Math.min(165, animatedAngleRef.current + e.deltaY * 0.22));
    animatedAngleRef.current = nextAngle;
    setAnimatedAngle(nextAngle);

    let nearest = CHRONOS_SECTIONS[0];
    let minDist = Infinity;
    for (const s of CHRONOS_SECTIONS) {
      const dist = Math.abs(s.angle - nextAngle);
      if (dist < minDist) {
        minDist = dist;
        nearest = s;
      }
    }
    if (nearest.id !== activeSection) {
      onNavigate(nearest.id);
    }

    if (wheelSettleTimerRef.current) clearTimeout(wheelSettleTimerRef.current);
    wheelSettleTimerRef.current = setTimeout(() => {
      isWheelingRef.current = false;
      const start = animatedAngleRef.current;
      const target = nearest.angle;
      const delta = target - start;
      if (Math.abs(delta) < 0.2) {
        animatedAngleRef.current = target;
        setAnimatedAngle(target);
        return;
      }
      const startTime = performance.now();
      const duration = 220;
      const settle = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = easeInOutCubic(t);
        const val = start + delta * eased;
        animatedAngleRef.current = val;
        setAnimatedAngle(val);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(settle);
        } else {
          animatedAngleRef.current = target;
          setAnimatedAngle(target);
          rafRef.current = null;
        }
      };
      rafRef.current = requestAnimationFrame(settle);
    }, 150);
  };

  const activeArc = describeArc(R, animatedAngle - 7, animatedAngle + 7);
  const hoveredSection = hoveredId
    ? CHRONOS_SECTIONS.find((s) => s.id === hoveredId && s.id !== activeSection)
    : null;
  const hoverArc = hoveredSection
    ? describeArc(R, hoveredSection.angle - 5, hoveredSection.angle + 5)
    : null;

  const isDark = theme === "dark";

  return (
    <div
      className="theme-transition min-h-screen lg:h-[100dvh] lg:overflow-hidden flex flex-col"
      style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
    >
      <header
        className="theme-transition fixed top-0 left-0 right-0 h-[56px] md:h-[68px] lg:h-[72px] z-50 flex items-center justify-between px-4 md:px-8 border-b"
        style={{
          backgroundColor: "var(--bg-topbar)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate("about-me")}
            aria-label="Manudev B S — About Me"
            className="min-h-[40px] flex items-center gap-2.5 hover:opacity-80 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{ color: "var(--text-primary)" }}
          >


            <svg
              aria-hidden="true"
              width="30"
              height="26"
              viewBox="0 0 36 30"
              fill="none"
            >
              <path
                d="M 4 25 C 7 25 8 22 9 16 L 11.5 5.5 C 12 3.5 10.5 2.5 8 2.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M 11.5 5.5 L 18 22.5 L 25.5 5.5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 25.5 5.5 L 28.2 21.5 C 28.8 24.5 30.5 25.5 33 24.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 2.5 25 L 7 25 M 23.5 5.5 C 25.5 3.2 28 3 29.5 4.2"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="hidden xl:flex items-center gap-3">
          <span style={{ color: "var(--border-strong)" }}>——</span>
          <span
            className="font-mono text-[11px] tracking-[0.14em] uppercase"
            style={{ color: "var(--text-secondary)" }}
          >
            {PROFILE.subtitle}
          </span>
          <span style={{ color: "var(--border-strong)" }}>——</span>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {localClock && (
            <span
              className="hidden md:inline font-mono text-[11px] tracking-[0.12em] uppercase"
              style={{ color: "var(--text-muted)" }}
              title="Local time"
            >
              {localClock} IST
            </span>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
              backgroundColor: "var(--bg-secondary)",
            }}
          >
            {theme === "dark" ? (
              <Sun size={17} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="min-h-[40px] px-3 md:px-4 border font-mono text-[11px] md:text-[12px] tracking-[0.12em] uppercase flex items-center gap-1.5 transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
              backgroundColor: "var(--bg-elevated)",
            }}
          >
            <span>RESUME</span>
            <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="pt-[56px] md:pt-[68px] lg:pt-[72px] flex-1 flex flex-col lg:flex-row lg:h-[100dvh] lg:min-h-0">
        <aside
          onWheel={handleWatchWheel}
          className="theme-transition hidden lg:flex lg:w-1/3 lg:h-[calc(100dvh-72px)] shrink-0 overflow-hidden flex-col justify-between relative select-none"
          style={{
            backgroundColor: "var(--bg-main)",
          }}
        >
          <div className="relative flex-1 w-full h-full flex items-center justify-start overflow-hidden">
            <div
              className="relative h-full max-w-full"
              style={{ aspectRatio: `${VB_W} / ${VB_H}` }}
            >
              <svg
                aria-hidden="true"
                className="w-full h-full block"
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                preserveAspectRatio="xMinYMid meet"
              >
                <defs>
                  <radialGradient id="chronosSunburst" cx="0%" cy="50%" r="100%">
                    <stop offset="0%" stopColor={isDark ? "#262626" : "#B8B8B8"} stopOpacity="0.92" />
                    <stop offset="45%" stopColor={isDark ? "#161616" : "#C8C8C8"} stopOpacity="0.85" />
                    <stop offset="82%" stopColor={isDark ? "#0E0E0E" : "#D2D2D2"} stopOpacity="0.95" />
                    <stop offset="100%" stopColor={isDark ? "#0A0A0A" : "#D8D8D8"} stopOpacity="1" />
                  </radialGradient>

                  <linearGradient id="chronosSteelBezel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={isDark ? "#7A7A7A" : "#111111"} />
                    <stop offset="30%" stopColor={isDark ? "#2E2E2E" : "#7A7A7A"} />
                    <stop offset="52%" stopColor={isDark ? "#A6A6A6" : "#0A0A0A"} />
                    <stop offset="78%" stopColor={isDark ? "#222222" : "#8E8E8E"} />
                    <stop offset="100%" stopColor={isDark ? "#525252" : "#1F1F1F"} />
                  </linearGradient>

                  <linearGradient id="chronosHandLight" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={isDark ? "#FFFFFF" : "#000000"} />
                    <stop offset="100%" stopColor={isDark ? "#CCCCCC" : "#222222"} />
                  </linearGradient>
                  <linearGradient id="chronosHandShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={isDark ? "#8A8A8A" : "#3A3A3A"} />
                    <stop offset="100%" stopColor={isDark ? "#404040" : "#5E5E5E"} />
                  </linearGradient>

                  <filter id="chronosHandShadowFilter" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow
                      dx="2"
                      dy="3"
                      stdDeviation="3"
                      floodColor="#000000"
                      floodOpacity={isDark ? "0.65" : "0.22"}
                    />
                  </filter>

                  <filter id="chronosArcSheen" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                <path
                  d={`M ${CX} ${CY - R} A ${R} ${R} 0 0 1 ${CX} ${CY + R} Z`}
                  fill="url(#chronosSunburst)"
                />

                <circle
                  cx={CX}
                  cy={CY}
                  r={R + 3}
                  fill="none"
                  stroke="url(#chronosSteelBezel)"
                  strokeWidth="4"
                  opacity="0.9"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={R - 4}
                  fill="none"
                  stroke={isDark ? "#1C1C1C" : "#D0D0D0"}
                  strokeWidth="1.5"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={R - 10}
                  fill="none"
                  stroke="var(--watch-rings)"
                  strokeWidth="0.75"
                  strokeDasharray="1 3"
                />

                <circle
                  cx={CX}
                  cy={CY}
                  r={Math.round(R * 0.88)}
                  fill="none"
                  stroke="var(--watch-rings)"
                  strokeWidth="1"
                  opacity="0.75"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={Math.round(R * 0.74)}
                  fill="none"
                  stroke="var(--watch-rings)"
                  strokeWidth="0.75"
                  strokeDasharray="2 4"
                  opacity="0.65"
                  transform={`rotate(${(animatedAngle * 0.35).toFixed(2)} ${CX} ${CY})`}
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={Math.round(R * 0.58)}
                  fill="none"
                  stroke="var(--watch-rings)"
                  strokeWidth="0.85"
                  opacity="0.55"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={Math.round(R * 0.42)}
                  fill="none"
                  stroke="var(--watch-rings)"
                  strokeWidth="0.6"
                  opacity="0.4"
                />

                <g>
                  {CALIBRATION_TICKS.map((deg) => {
                    const isSectionAngle = CHRONOS_SECTIONS.some((s) => s.angle === deg);
                    const isMajor = deg % 30 === 0;
                    const isIntermediate = !isMajor && deg % 15 === 0;
                    const len = isSectionAngle ? 18 : isMajor ? 14 : isIntermediate ? 10 : 6;
                    const strokeW = isSectionAngle ? 1.5 : isIntermediate ? 1 : 0.75;
                    const outerPt = polarPoint(R - 10, deg);
                    const innerPt = polarPoint(R - 10 - len, deg);
                    return (
                      <line
                        key={deg}
                        x1={outerPt.x.toFixed(1)}
                        y1={outerPt.y.toFixed(1)}
                        x2={innerPt.x.toFixed(1)}
                        y2={innerPt.y.toFixed(1)}
                        stroke={isSectionAngle ? "var(--text-secondary)" : "var(--watch-ticks)"}
                        strokeWidth={strokeW}
                        opacity={isSectionAngle ? 0.85 : 0.55}
                      />
                    );
                  })}
                </g>

                {hoverArc && (
                  <path
                    d={hoverArc}
                    fill="none"
                    stroke="var(--text-secondary)"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                )}

                <path
                  d={activeArc}
                  fill="none"
                  stroke="var(--watch-arc)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  filter="url(#chronosArcSheen)"
                />

                {CHRONOS_SECTIONS.map((s) => {
                  const isActive = s.id === activeSection;
                  const isHovered = s.id === hoveredId;
                  const svgRotate = s.angle - 90;
                  return (
                    <g key={s.id} transform={`rotate(${svgRotate} ${CX} ${CY})`}>
                      {isActive ? (
                        <>
                          <polygon
                            points={`${CX + R - 34},${CY - 2.4} ${CX + R - 16},${CY - 3.2} ${CX + R - 11},${CY} ${CX + R - 16},${CY + 3.2} ${CX + R - 34},${CY + 2.4}`}
                            fill="var(--watch-marker-active)"
                            filter="url(#chronosArcSheen)"
                          />
                          <circle
                            cx={CX + R}
                            cy={CY}
                            r="3"
                            fill="var(--watch-marker-active)"
                          />
                        </>
                      ) : (
                        <>
                          <polygon
                            points={`${CX + R - 30},${CY - 1.6} ${CX + R - 16},${CY - 2} ${CX + R - 13},${CY} ${CX + R - 16},${CY + 2} ${CX + R - 30},${CY + 1.6}`}
                            fill={isHovered ? "var(--text-primary)" : "var(--watch-ticks)"}
                          />
                          <polygon
                            points={`${CX + R - 30},${CY - 1.6} ${CX + R - 16},${CY - 2} ${CX + R - 13},${CY} ${CX + R - 30},${CY}`}
                            fill={isHovered ? "var(--text-primary)" : "var(--text-secondary)"}
                            opacity={isHovered ? 0.95 : 0.6}
                          />
                          <circle
                            cx={CX + R}
                            cy={CY}
                            r={isHovered ? 2.5 : 1.75}
                            fill={isHovered ? "var(--text-primary)" : "var(--watch-rim)"}
                          />
                        </>
                      )}
                    </g>
                  );
                })}

                <g
                  transform={`translate(${CX} ${CY}) rotate(60)`}
                  opacity={isDark ? "0.52" : "0.62"}
                  filter="url(#chronosHandShadowFilter)"
                >
                  <path
                    fillRule="evenodd"
                    fill="var(--text-secondary)"
                    d="
                    M -1.5 -164 L 1.5 -164 L 2.2 -134
                    C 4 -120 9 -110 18 -104
                    C 9 -98 4 -90 2.8 -82
                    C 4.5 -81 4.5 -77 2.4 -76
                    C 4.5 -58 5 -38 2.2 -24
                    C 4.5 -23 4.5 -19 2.4 -18
                    L 2.4 -12
                    C 7 -10 11 -5.5 11 0
                    A 11 11 0 1 1 -11 0
                    C -11 -5.5 -7 -10 -2.4 -12
                    L -2.4 -18
                    C -4.5 -19 -4.5 -23 -2.2 -24
                    C -5 -38 -4.5 -58 -2.4 -76
                    C -4.5 -77 -4.5 -81 -2.8 -82
                    C -4 -90 -9 -98 -18 -104
                    C -9 -110 -4 -120 -2.2 -134 Z

                    M 0 -3.5 A 3.5 3.5 0 1 0 0 3.5 A 3.5 3.5 0 1 0 0 -3.5 Z
                  "
                  />
                </g>

                <g
                  transform={`translate(${CX} ${CY}) rotate(${animatedAngle.toFixed(2)})`}
                  filter="url(#chronosHandShadowFilter)"
                >
                  <path
                    fillRule="evenodd"
                    fill="url(#chronosHandLight)"
                    d="
                    M -1.2 -246 L 1.2 -246 L 2 -198
                    C 4 -182 10 -170 19 -163
                    C 10 -156 4 -146 2.6 -136
                    C 4.6 -135 4.6 -131 2.2 -130
                    C 4.8 -98 5.2 -54 2.2 -24
                    C 4.5 -23 4.5 -19 2.4 -18
                    L 2.4 -12
                    C 7 -10 11 -5.5 11 0
                    A 11 11 0 1 1 -11 0
                    C -11 -5.5 -7 -10 -2.4 -12
                    L -2.4 -18
                    C -4.5 -19 -4.5 -23 -2.2 -24
                    C -5.2 -54 -4.8 -98 -2.2 -130
                    C -4.6 -131 -4.6 -135 -2.6 -136
                    C -4 -146 -10 -156 -19 -163
                    C -10 -170 -4 -182 -2 -198 Z

                    M 0 -1.8 A 1.8 1.8 0 1 0 0 1.8 A 1.8 1.8 0 1 0 0 -1.8 Z
                  "
                  />
                </g>

                <g
                  transform={`translate(${CX} ${CY}) rotate(${realTime.second})`}
                  opacity={isDark ? "0.75" : "0.8"}
                >
                  <path
                    fillRule="evenodd"
                    fill="var(--text-secondary)"
                    d="
                    M -0.6 -222 L 0.6 -222 L 1.1 -180
                    C 2.2 -168 5 -160 9.5 -155
                    C 5 -150 2.2 -142 1.4 -134
                    C 2.4 -133 2.4 -131 1.2 -130
                    C 2.2 -95 2.4 -52 1.1 -22
                    L 1.1 28 L -1.1 28 L -1.1 -22
                    C -2.4 -52 -2.2 -95 -1.2 -130
                    C -2.4 -131 -2.4 -133 -1.4 -134
                    C -2.2 -142 -5 -150 -9.5 -155
                    C -5 -160 -2.2 -168 -1.1 -180 Z
                  "
                  />
                </g>

                <circle
                  cx={CX}
                  cy={CY}
                  r="24"
                  fill={isDark ? "#1C1C1C" : "#B8B8B8"}
                  stroke="var(--watch-rim)"
                  strokeWidth="1.5"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r="18"
                  fill="url(#chronosSteelBezel)"
                  stroke={isDark ? "#111111" : "#1A1A1A"}
                  strokeWidth="1"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r="12"
                  fill={isDark ? "#161616" : "#C8C8C8"}
                  stroke="var(--border-strong)"
                  strokeWidth="0.75"
                />
                <circle cx={CX} cy={CY} r="6.5" fill={isDark ? "#2A2A2A" : "#1A1A1A"} />
                <circle cx={CX} cy={CY} r="3" fill="var(--watch-marker-active)" />
              </svg>

              <nav
                aria-label="CHRONOS primary watch navigation"
                className="absolute inset-0 pointer-events-none"
              >
                {CHRONOS_SECTIONS.map((s, idx) => {
                  const isActive = s.id === activeSection;
                  const isHovered = s.id === hoveredId;
                  // Fixed 20px radial gap outside the outer bezel R
                  const pt = polarPoint(R + 60, s.angle);
                  const leftPct = (pt.x / VB_W) * 100;
                  const topPct = (pt.y / VB_H) * 100;

                  return (
                    <button
                      key={s.id}
                      ref={(el) => (navRefs.current[idx] = el)}
                      type="button"
                      onClick={() => onNavigate(s.id)}
                      onMouseEnter={() => setHoveredId(s.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onKeyDown={(e) => handleMarkerKeyDown(e, idx)}
                      aria-current={isActive ? "page" : undefined}
                      style={{
                        left: `${leftPct.toFixed(2)}%`,
                        top: `${topPct.toFixed(2)}%`,
                        transform: `translateY(-50%) translateX(${isHovered && !isActive ? "4px" : "0px"})`,
                        color: isActive
                          ? "var(--text-primary)"
                          : isHovered
                            ? "var(--text-primary)"
                            : "var(--text-muted)",
                        transition: "transform 150ms ease, color 150ms ease",
                      }}
                      className={`pointer-events-auto absolute min-h-[44px] px-0 flex items-center gap-2 font-mono uppercase whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${isActive
                        ? "text-[13px] font-medium tracking-[0.12em]"
                        : "text-[12px] font-normal tracking-[0.14em]"
                        }`}
                    >
                      <span>{s.label}</span>
                      {isActive && (
                        <span
                          className="font-mono text-[10px] tracking-[0.12em] px-1.5 py-0.5 border"
                          style={{
                            borderColor: "var(--border-strong)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          {s.num}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div
            className="px-8 py-4 flex items-center justify-between border-t"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <div className="flex items-center gap-3">
              <span
                className="font-mono text-[12px] font-medium tracking-[0.14em]"
                style={{ color: "var(--text-primary)" }}
              >
                {current.num} / 06
              </span>
              <div className="flex items-center gap-1" aria-hidden="true">
                {CHRONOS_SECTIONS.map((s) => (
                  <span
                    key={s.id}
                    className="h-[2px] transition-all duration-300"
                    style={{
                      width: s.id === activeSection ? "16px" : "6px",
                      backgroundColor:
                        s.id === activeSection ? "var(--text-primary)" : "var(--border-strong)",
                    }}
                  />
                ))}
              </div>
            </div>
            <span
              className="font-mono text-[10px] tracking-[0.14em] uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              {PROFILE.footerLine2}
            </span>
          </div>
        </aside>

        <div
          ref={scrollRef}
          className="theme-transition w-full lg:w-2/3 lg:h-[calc(100dvh-72px)] lg:overflow-y-auto lg:overflow-x-hidden chronos-scroll min-w-0 flex flex-col justify-between pb-24 lg:pb-0"
          style={{ backgroundColor: "var(--bg-main)" }}
        >
          <main className="px-5 md:px-10 lg:px-14 py-8 md:py-12 w-full">
            {children}

            <footer
              className="mt-16 pt-8 border-t flex items-center justify-between gap-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              {(() => {
                const idx = CHRONOS_SECTIONS.findIndex((s) => s.id === activeSection);
                const prev = CHRONOS_SECTIONS[(idx - 1 + CHRONOS_SECTIONS.length) % CHRONOS_SECTIONS.length];
                const next = CHRONOS_SECTIONS[(idx + 1) % CHRONOS_SECTIONS.length];
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate(prev.id)}
                      className="min-h-[44px] flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:opacity-75"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span>←</span>
                      <span>PREVIOUS: {prev.label}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(next.id)}
                      className="min-h-[44px] flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:opacity-75"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <span>NEXT: {next.label}</span>
                      <span>→</span>
                    </button>
                  </>
                );
              })()}
            </footer>
          </main>
        </div>
      </div>

      <nav
        aria-label="CHRONOS mobile watch navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t"
        style={{
          backgroundColor: "var(--bg-topbar)",
          borderColor: "var(--border-subtle)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="grid grid-cols-6">
          {CHRONOS_SECTIONS.map((s) => {
            const isActive = s.id === activeSection;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate(s.id)}
                aria-label={s.label}
                aria-current={isActive ? "page" : undefined}
                className="min-h-[54px] flex flex-col items-center justify-center gap-1 px-1 transition-colors relative"
                style={{
                  color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                  backgroundColor: isActive ? "var(--bg-secondary)" : "transparent",
                }}
              >
                {isActive && (
                  <span
                    className="absolute top-0 left-2 right-2 h-[2px]"
                    style={{ backgroundColor: "var(--text-primary)" }}
                  />
                )}
                <span className="font-mono text-[9px] tracking-[0.12em]">{s.num}</span>
                <span className="font-mono text-[10px] font-medium tracking-[0.06em] uppercase">
                  {s.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
