import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ChronosShell, { CHRONOS_SECTIONS } from "./components/ChronosShell";
import About from "./components/About";
import Tech from "./components/Tech";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import ResumeModal from "./components/ResumeModal";
import { PROJECTS } from "./constants";

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  if (!raw) return { section: "about-me", projectSlug: null, notFound: false };
  if (raw.startsWith("projects/")) {
    const slug = raw.slice("projects/".length);
    const exists = PROJECTS.some((p) => p.slug === slug);
    return exists
      ? { section: "projects", projectSlug: slug, notFound: false }
      : { section: "about-me", projectSlug: null, notFound: true };
  }
  const match = CHRONOS_SECTIONS.find((s) => s.id === raw);
  if (match) return { section: match.id, projectSlug: null, notFound: false };
  return { section: "about-me", projectSlug: null, notFound: true };
}

function App() {
  const initial = parseHash();
  const [activeSection, setActiveSection] = useState(initial.section);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(initial.projectSlug);
  const [isNotFound, setIsNotFound] = useState(initial.notFound);
  const [direction, setDirection] = useState(1);

  const [theme, setTheme] = useState(() => {
    const saved = window.localStorage.getItem("chronos-theme");
    return saved === "light" ? "light" : "dark";
  });

  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollRef = useRef(null);
  const savedProjectsScrollRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    window.localStorage.setItem("chronos-theme", theme);
  }, [theme]);

  // Browser back/forward hash sync
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setActiveSection(parsed.section);
      setSelectedProjectSlug(parsed.projectSlug);
      setIsNotFound(parsed.notFound);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const scrollToTop = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  // Ensure mobile & desktop scroll to top whenever activeSection changes
  useEffect(() => {
    if (!selectedProjectSlug) {
      scrollToTop();
    }
  }, [activeSection, selectedProjectSlug]);

  const handleNavigate = (targetSection) => {
    if (targetSection === activeSection && !selectedProjectSlug && !isNotFound) {
      // Repeated active selection preserves scroll position
      return;
    }

    const curIdx = CHRONOS_SECTIONS.findIndex((s) => s.id === activeSection);
    const nextIdx = CHRONOS_SECTIONS.findIndex((s) => s.id === targetSection);
    setDirection(nextIdx >= curIdx ? 1 : -1);

    setIsNotFound(false);
    setSelectedProjectSlug(null);
    setActiveSection(targetSection);
    window.history.pushState(null, "", `#${targetSection}`);
    scrollToTop();
  };

  const handleSelectProject = (slug) => {
    // Save current timeline scroll position before opening detail view
    if (!selectedProjectSlug && scrollRef.current) {
      savedProjectsScrollRef.current = scrollRef.current.scrollTop;
    }
    setSelectedProjectSlug(slug);
    window.history.pushState(null, "", `#projects/${slug}`);
    scrollToTop();
  };

  const handleBackToProjects = () => {
    setSelectedProjectSlug(null);
    window.history.pushState(null, "", "#projects");
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTo({ top: savedProjectsScrollRef.current, behavior: "auto" });
      }
    });
  };

  const renderContent = () => {
    if (isNotFound) {
      return (
        <div className="py-16 flex flex-col items-start gap-6">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: "var(--text-muted)" }}>
            404 // CHRONOS
          </span>
          <h1 className="font-display text-[36px] md:text-[52px] font-medium" style={{ color: "var(--text-primary)" }}>
            A Moment Lost in Time.
          </h1>
          <p className="font-body text-[15px] max-w-[55ch]" style={{ color: "var(--text-secondary)" }}>
            The requested chapter does not exist in this timeline. Return to the present to continue exploring.
          </p>
          <button
            type="button"
            onClick={() => handleNavigate("about-me")}
            className="min-h-[44px] px-6 py-3 font-mono text-[12px] tracking-[0.12em] uppercase"
            style={{ backgroundColor: "var(--text-primary)", color: "var(--bg-main)" }}
          >
            RETURN TO ABOUT
          </button>
        </div>
      );
    }

    switch (activeSection) {
      case "techstack":
        return <Tech />;
      case "projects":
        return (
          <Projects
            selectedSlug={selectedProjectSlug}
            onSelectProject={handleSelectProject}
            onBackToTimeline={handleBackToProjects}
            scrollRef={scrollRef}
          />
        );
      case "experience":
        return <Experience />;
      case "education":
        return <Education />;
      case "contact":
        return <Contact />;
      case "about-me":
      default:
        return <About onNavigate={handleNavigate} onOpenResume={() => setResumeOpen(true)} />;
    }
  };

  const motionKey = isNotFound ? "404" : selectedProjectSlug ? `project-${selectedProjectSlug}` : activeSection;

  return (
    <>
      <ChronosShell
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        onOpenResume={() => setResumeOpen(true)}
        scrollRef={scrollRef}
      >
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => {
            if (!selectedProjectSlug) scrollToTop();
          }}
        >
          <motion.div
            key={motionKey}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * 20 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction * -16 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.08 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </ChronosShell>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default App;
