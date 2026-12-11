import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react';
import {
  CASE_STUDIES,
  INQUIRY_AREAS,
  OWNER_PROFILE,
  SCENE_NAV,
  type CaseStudy,
  type InquiryKey,
} from '@/data/portfolio';
import { HeroSculptureCanvas } from '@/components/HeroSculptureCanvas';
import { InquiryVisualizer2D } from '@/components/InquiryVisualizer2D';
import { SystemDiagrams } from '@/components/SystemDiagrams';
import { CaseStudyModal } from '@/components/CaseStudyModal';

export function App() {
  const [activeInterest, setActiveInterest] = useState<InquiryKey>('cloud');
  const [activeScene, setActiveScene] = useState<string>('01');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-scene]');
    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sceneId = entry.target.getAttribute('data-scene');
            if (sceneId) setActiveScene(sceneId);
          }
        });
      },
      { threshold: 0.35 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openStudyById = (id?: string) => {
    if (!id) return;
    const found = CASE_STUDIES.find((c) => c.id === id);
    if (found) setSelectedStudy(found);
  };

  const selectedArea =
    INQUIRY_AREAS.find((area) => area.key === activeInterest) ?? INQUIRY_AREAS[0];

  return (
    <div className="relative min-h-screen bg-white text-slate-900 font-body">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 border-b border-sky-100">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#scene-01"
            className="font-display text-base md:text-lg font-medium tracking-tight text-slate-900 hover:text-sky-600 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            {OWNER_PROFILE.namePlaceholder}
          </a>

          {/* Zone 2: Concise Single-Line Nav Links */}
          <nav
            aria-label="Portfolio sections"
            className="hidden md:flex items-center gap-6"
          >
            {SCENE_NAV.map((item) => {
              const isActive = activeScene === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.targetId}`}
                  className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                    isActive
                      ? 'text-sky-700 underline underline-offset-8 decoration-sky-400'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#scene-04"
              className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-medium hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Case Studies
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2.5 rounded-lg border border-sky-200 text-slate-700 hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden px-5 pb-4 pt-2 border-t border-sky-100 bg-white flex flex-col gap-1.5"
          >
            {SCENE_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.targetId}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                  activeScene === item.id
                    ? 'bg-sky-50 text-sky-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs tabular-nums">{item.index}</span>
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* SCENE 01 — HERO WITH ONE FLUID 3D OBJECT THAT EXITS ON SCROLL */}
        <section
          id="scene-01"
          data-scene="01"
          className="sky-hero-wash border-b border-sky-100"
        >
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="mask-line">
                <div className="mask-reveal-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
                  <span className="text-sky-700 font-medium">01. Entrance</span>
                  <span aria-hidden="true">·</span>
                  <span>{OWNER_PROFILE.roleTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{OWNER_PROFILE.collegeRole}</span>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] lg:leading-[1.06] tracking-[-0.025em] font-medium text-slate-900 text-balance">
                <span className="mask-line">
                  <span className="mask-reveal-1 block">{OWNER_PROFILE.namePlaceholder}</span>
                </span>
                <span className="mask-line">
                  <span className="mask-reveal-2 block text-sky-600">{OWNER_PROFILE.headlineLead}</span>
                </span>
                <span className="mask-line">
                  <span className="mask-reveal-3 block">{OWNER_PROFILE.headlineSub}</span>
                </span>
              </h1>

              <div className="mask-line">
                <p className="mask-reveal-4 font-body text-base md:text-lg text-slate-600 max-w-lg text-pretty leading-relaxed">
                  {OWNER_PROFILE.intro}
                </p>
              </div>

              <div className="mask-line pt-2 flex flex-wrap items-center gap-6">
                <a
                  href="#scene-02"
                  className="mask-reveal-4 group inline-flex items-center gap-3 text-sm font-medium text-sky-700 hover:text-slate-900 transition-colors duration-200 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                >
                  <span className="w-8 h-px bg-sky-500 group-hover:w-12 transition-all duration-200" />
                  <span>Explore the work</span>
                  <ArrowDown
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#scene-04"
                  className="mask-reveal-4 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                >
                  View case studies
                </a>
              </div>
            </div>

            {/* Single Hero 3D Sculpture that exits gracefully on scroll */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <HeroSculptureCanvas motionPaused={motionPaused} />
              <div className="flex items-center gap-3 mt-1">
                <button
                  type="button"
                  onClick={() => setMotionPaused((prev) => !prev)}
                  aria-pressed={motionPaused}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-200 bg-white text-xs font-medium text-slate-600 hover:text-sky-700 hover:border-sky-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  {motionPaused ? (
                    <>
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Resume 3D</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3" aria-hidden="true" />
                      <span>Pause 3D</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 02 — WHO I AM (Clean 2D Editorial Flow) */}
        <section
          id="scene-02"
          data-scene="02"
          className="bg-white border-b border-sky-100"
        >
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-mono text-xs text-sky-700">02. Who I Am</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[1.13] tracking-[-0.02em] font-medium text-slate-900 text-balance">
                I understand systems best by building them from the inside out.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs text-sky-700">Learning in Motion</span>
                <p className="font-body text-base md:text-lg text-slate-800 text-pretty leading-relaxed">
                  I am a student developer drawn to how cloud infrastructure, software engineering,
                  and intelligent systems fit together.
                </p>
                <p className="font-body text-sm md:text-base text-slate-600 text-pretty leading-relaxed">
                  Every project begins as a question about architecture or coordination—and grows
                  through experimentation, testing, and refinement.
                </p>
              </div>

              <div className="pt-5 border-t border-sky-100 flex flex-col gap-2">
                <span className="font-mono text-xs text-slate-500">Community</span>
                <p className="font-body text-sm text-slate-600 text-pretty leading-relaxed">
                  Founding member of my college&apos;s AWS group—exploring cloud fundamentals and
                  system design alongside curious peers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 03 — WHAT I EXPLORE (Fluid 2D Interactive Selection + Vector Schematic) */}
        <section
          id="scene-03"
          data-scene="03"
          className="bg-ice border-b border-sky-100"
        >
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-28 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-xl">
                <span className="font-mono text-xs text-sky-700">03. What I Explore</span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[1.13] tracking-[-0.02em] font-medium text-slate-900 text-balance">
                  Five spaces of inquiry.
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500">
                Select an area to inspect its schematic
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 flex flex-col divide-y divide-sky-100 border-y border-sky-100">
                {INQUIRY_AREAS.map((area) => {
                  const isSelected = activeInterest === area.key;
                  return (
                    <button
                      key={area.key}
                      type="button"
                      onClick={() => setActiveInterest(area.key)}
                      onMouseEnter={() => setActiveInterest(area.key)}
                      onFocus={() => setActiveInterest(area.key)}
                      aria-pressed={isSelected}
                      className={`text-left py-5 px-4 transition-colors duration-200 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isSelected ? 'bg-white' : 'hover:bg-white/60'
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2.5 font-mono text-xs">
                          <span className="text-sky-700 tabular-nums">{area.index}</span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="text-slate-500">{area.status}</span>
                        </div>
                        <span
                          className={`font-display text-lg md:text-xl font-medium transition-colors ${
                            isSelected ? 'text-sky-700' : 'text-slate-900'
                          }`}
                        >
                          {area.title}
                        </span>
                      </div>

                      <span
                        className={`w-6 h-px transition-all duration-200 shrink-0 ${
                          isSelected ? 'w-10 bg-sky-500' : 'bg-sky-200'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-6">
                <InquiryVisualizer2D area={selectedArea} onOpenCaseStudy={openStudyById} />
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 04 — CASE STUDIES & ILLUSTRATIVE ARCHITECTURE */}
        <section
          id="scene-04"
          data-scene="04"
          className="bg-white border-b border-sky-100"
        >
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-28 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-xl">
                <span className="font-mono text-xs text-sky-700">04. Projects & Architecture</span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] lg:leading-[1.13] tracking-[-0.02em] font-medium text-slate-900 text-balance">
                  Evidence-backed case studies.
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500">
                Honest scope · Verified vs planned
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CASE_STUDIES.map((study) => (
                <article
                  key={study.id}
                  className="rounded-2xl border border-sky-200/80 bg-ice p-6 flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-xs text-sky-700">{study.status}</span>
                    <h3 className="font-display text-xl font-medium text-slate-900">{study.title}</h3>
                    <p className="font-body text-sm text-slate-600 text-pretty leading-relaxed">
                      {study.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 pt-4 border-t border-sky-100">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500">
                      {study.stack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2.5">
                          <span>{tech}</span>
                          {idx < study.stack.length - 1 && <span aria-hidden="true">·</span>}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedStudy(study)}
                      className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-slate-900 transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <SystemDiagrams />
          </div>
        </section>

        {/* SCENE 05 — THE FORWARD DIRECTION */}
        <section id="scene-05" data-scene="05" className="bg-ice">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-20 md:py-28 flex flex-col justify-center gap-10">
            <div className="max-w-3xl flex flex-col gap-6">
              <span className="font-mono text-xs text-sky-700">05. Horizon & Connect</span>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] lg:leading-[1.06] tracking-[-0.025em] font-medium text-slate-900 text-balance">
                Still exploring.
                <br />
                Always building.
                <br />
                <span className="text-sky-600">Never finished learning.</span>
              </h2>

              <p className="font-body text-base md:text-lg text-slate-600 max-w-xl text-pretty leading-relaxed">
                Moving toward cloud-native AI systems, multi-agent coordination, and thoughtful
                software craft. Always glad to connect with fellow builders.
              </p>

              <div className="pt-2 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                  {OWNER_PROFILE.emailHref ? (
                    <a
                      href={OWNER_PROFILE.emailHref}
                      className="group inline-flex items-center gap-2 text-base text-slate-900 hover:text-sky-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                    >
                      <span className="underline underline-offset-4 decoration-sky-300 group-hover:decoration-sky-600">
                        {OWNER_PROFILE.emailPlaceholder}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-sky-600" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-sm text-slate-600 border-b border-dashed border-sky-300 pb-0.5">
                      {OWNER_PROFILE.emailPlaceholder}
                    </span>
                  )}

                  <span className="font-mono text-sm text-slate-600 border-b border-dashed border-sky-300 pb-0.5">
                    {OWNER_PROFILE.linkedinPlaceholder}
                  </span>

                  <span className="font-mono text-sm text-slate-600 border-b border-dashed border-sky-300 pb-0.5">
                    {OWNER_PROFILE.githubPlaceholder}
                  </span>
                </div>

                <p className="font-mono text-xs text-slate-500">
                  Contact and social links are marked as placeholders pending owner approval (no
                  unverified form submission or invented URLs).
                </p>
              </div>

              <footer className="pt-8 border-t border-sky-200/70 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-slate-500">
                <span>{OWNER_PROFILE.namePlaceholder} · AI/ML &amp; Cloud Portfolio</span>
                <span>Express + React + Vite</span>
              </footer>
            </div>
          </div>
        </section>
      </main>

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
    </div>
  );
}

export default App;
