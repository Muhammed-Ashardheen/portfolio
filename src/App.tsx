import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "./data/portfolioData";
import { ScrollSequenceBg } from "./components/ScrollSequenceBg";
import { ProjectVisual } from "./components/ProjectVisual";
import { ProjectsPage } from "./components/ProjectsPage";

gsap.registerPlugin(ScrollTrigger);

type PageRoute = "home" | "projects";

const NAV_ITEMS = [
  { id: "top", label: "Home", route: "home" as const },
  { id: "about", label: "About", route: "home" as const },
  { id: "projects", label: "Projects", route: "projects" as const },
  { id: "experience", label: "Experience", route: "home" as const },
  { id: "education", label: "Education", route: "home" as const }
] as const;

function getRouteFromLocation(): PageRoute {
  return window.location.pathname.toLowerCase().startsWith("/projects") ? "projects" : "home";
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(getRouteFromLocation);
  const [activeSection, setActiveSection] = useState<string>("top");
  const pageRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateToProjects = useCallback(() => {
    if (window.location.pathname !== "/projects") {
      window.history.pushState({}, "", "/projects");
    }
    setRoute("projects");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const navigateToHome = useCallback((sectionId?: string) => {
    const targetHash = sectionId && sectionId !== "top" ? `/#${sectionId}` : "/";
    if (window.location.pathname !== "/" || window.location.hash !== (sectionId && sectionId !== "top" ? `#${sectionId}` : "")) {
      window.history.pushState({}, "", targetHash);
    }
    setRoute("home");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!sectionId || sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const targetEl = document.getElementById(sectionId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
        ScrollTrigger.refresh();
      });
    });
  }, []);

  useEffect(() => {
    if (route !== "home") return;

    const scopeEl = pageRef.current;
    if (!scopeEl) return;

    const ctx = gsap.context(() => {
      const navTargets: Array<{ id: string; el: Element | null }> = [
        { id: "top", el: document.getElementById("top") },
        { id: "about", el: scopeEl.querySelector(".about-split") },
        { id: "projects", el: document.getElementById("projects") },
        { id: "experience", el: document.getElementById("experience") },
        { id: "education", el: document.getElementById("education") },
        { id: "contact", el: document.getElementById("contact") }
      ];

      navTargets.forEach(({ id, el }) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id)
        });
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (progressBarRef.current) {
          gsap.to(progressBarRef.current, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scopeEl,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true
            }
          });
        }

        gsap.from("[data-hero-reveal]", {
          opacity: 0.08,
          y: 16,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-section]").forEach((sectionEl) => {
          gsap.from(sectionEl, {
            opacity: 0.08,
            y: 18,
            duration: 0.58,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 88%",
              once: true
            }
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((groupEl) => {
          const items = groupEl.querySelectorAll<HTMLElement>("[data-reveal-item]");
          if (items.length === 0) return;

          gsap.from(items, {
            opacity: 0.08,
            y: 18,
            duration: 0.55,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: groupEl,
              start: "top 86%",
              once: true
            }
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 0 });
        }
      });
    }, scopeEl);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [route]);

  return (
    <>
      <a href="#mainContent" className="skip-link">
        Skip to content
      </a>

      {/* HEADER NAVIGATION */}
      <header className="site-nav">
        <div className="site-nav__inner">
          <a
            href="/"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome("top");
            }}
          >
            {PORTFOLIO_DATA.brand}
          </a>
          <div className="nav-right">
            <nav aria-label="Primary Navigation">
              <ul className="nav-links">
                {NAV_ITEMS.map((item) => {
                  const isCurrent =
                    route === "projects"
                      ? item.route === "projects"
                      : item.route === "home" && activeSection === item.id;
                  const href = item.route === "projects" ? "/projects" : `/#${item.id}`;

                  return (
                    <li key={item.id}>
                      <a
                        href={href}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          if (item.route === "projects") {
                            navigateToProjects();
                          } else {
                            navigateToHome(item.id);
                          }
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <a
              href="/#contact"
              className="pill-cta pill-cta--light"
              onClick={(e) => {
                e.preventDefault();
                navigateToHome("contact");
              }}
            >
              <span>Get in touch</span>
              <span className="pill-cta__circle" aria-hidden="true">
                &#8594;
              </span>
            </a>
          </div>
        </div>
      </header>

      {route === "projects" ? (
        <ProjectsPage onNavigateHome={navigateToHome} />
      ) : (
        <>
          <ScrollSequenceBg />

          <div className="scroll-progress" aria-hidden="true">
            <div className="scroll-progress__bar" ref={progressBarRef} />
          </div>

          <div className="page-foreground" ref={pageRef}>
            <main id="mainContent">
              {/* 1. HERO */}
              <section className="hero" id="top" aria-labelledby="heroHeading">
                <div className="container hero-foreground">
                  <div className="hero-main">
                    <div data-hero-reveal>
                      <p className="hero-intro">{PORTFOLIO_DATA.heroIntro}</p>
                      <h1 className="hero-title" id="heroHeading">
                        Web
                        <br />
                        Developer
                      </h1>
                    </div>

                    <div className="hero-quote-box" data-hero-reveal>
                      <p className="hero-quote-title">{PORTFOLIO_DATA.heroQuoteTitle}</p>
                      <p className="hero-quote-copy">{PORTFOLIO_DATA.heroQuoteCopy}</p>
                    </div>
                  </div>

                  <div className="hero-pillars" data-hero-reveal>
                    {PORTFOLIO_DATA.pillars.map((pillar) => (
                      <div key={pillar.num}>
                        <span className="pillar__num">{pillar.num}</span>
                        <div className="pillar__title">{pillar.title}</div>
                        <div className="pillar__sub">{pillar.subtitle}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 2. CREDENTIALS STRIP */}
              <section
                className="credentials-strip"
                aria-label="Verified Experience and Academic Background"
              >
                <div className="container credentials-row" data-reveal-section>
                  <p className="credentials-label">Experience &amp; Academic Background</p>
                  {PORTFOLIO_DATA.credentials.map((item) => (
                    <div className="credential-item" key={item.label}>
                      <span className="credential-mark" aria-hidden="true">
                        {item.badge}
                      </span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. ABOUT & SELECTED PROJECTS */}
              <section className="section" id="about" aria-labelledby="aboutHeading">
                <div className="container">
                  <div className="about-split" data-reveal-section>
                    <div>
                      <span className="section-kicker">Summary</span>
                      <h2 className="section-heading" id="aboutHeading">
                        {PORTFOLIO_DATA.summaryHeading}
                      </h2>
                    </div>

                    <div className="about-right">
                      <p className="about-lead">{PORTFOLIO_DATA.summaryBody}</p>
                      <div className="about-actions">
                        <span className="about-note">Based in {PORTFOLIO_DATA.location}</span>
                        <a
                          href="/projects"
                          className="pill-cta pill-cta--accent"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToProjects();
                          }}
                        >
                          <span>View all projects</span>
                          <span className="pill-cta__circle" aria-hidden="true">
                            &#8594;
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="projects-grid" id="projects" data-reveal-group>
                    {PORTFOLIO_DATA.projects.map((project) => (
                      <article className="project-card" key={project.index} data-reveal-item>
                        {/* EDITABLE PLACEHOLDER: Replace ProjectVisual with screenshot <img> when available */}
                        <div className="project-card__media" aria-hidden="true">
                          <span className="project-card__index">{project.index}</span>
                          <ProjectVisual visualKey={project.visualKey} />
                        </div>
                        <div className="project-card__body">
                          <span className="project-card__role">{project.role}</span>
                          <h3 className="project-card__title">{project.title}</h3>
                          <p className="project-card__desc">{project.description}</p>
                          <div className="tag-row" aria-label="Technologies used">
                            {project.skills.map((skill) => (
                              <span className="tag" key={skill}>
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              {/* 4. EXPERIENCE & TECHNICAL SKILLS */}
              <section
                className="section section--bordered"
                id="experience"
                aria-labelledby="expHeading"
              >
                <div className="container">
                  <div className="section-header-row" data-reveal-section>
                    <div>
                      <span className="section-kicker">Internships &amp; Stack</span>
                      <h2 className="section-heading" id="expHeading">
                        Experience &amp; Technical Skills
                      </h2>
                    </div>
                  </div>

                  <div className="exp-grid" data-reveal-group>
                    {PORTFOLIO_DATA.internships.map((exp) => (
                      <article className="exp-card" key={exp.num} data-reveal-item>
                        <div className="exp-card__top">
                          <span className="exp-card__num">{exp.num}</span>
                          <span className="exp-card__badge">{exp.duration}</span>
                        </div>
                        <div>
                          <h3 className="exp-card__title">{exp.title}</h3>
                          <p className="exp-card__org">
                            {exp.organization} &middot; {exp.location}
                          </p>
                        </div>
                        <ul className="exp-card__bullets">
                          {exp.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>

                  <div className="skills-grid" id="skills" data-reveal-group>
                    {PORTFOLIO_DATA.skills.map((skill) => (
                      <div className="skill-tile" key={skill.name} data-reveal-item>
                        <span className="skill-tile__code" aria-hidden="true">
                          {skill.code}
                        </span>
                        <div className="skill-tile__name">{skill.name}</div>
                        <div className="skill-tile__group">{skill.category}</div>
                      </div>
                    ))}
                  </div>

                  <div className="practices-bar" data-reveal-section>
                    <span className="practices-bar__label">Development Practices</span>
                    <div className="tag-row">
                      {PORTFOLIO_DATA.practices.map((practice) => (
                        <span className="tag" key={practice}>
                          {practice}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 5. EDUCATION & ACHIEVEMENTS */}
              <section
                className="section section--bordered"
                id="education"
                aria-labelledby="eduHeading"
              >
                <div className="container">
                  <div className="section-header-row" data-reveal-section>
                    <div>
                      <span className="section-kicker">Background</span>
                      <h2 className="section-heading" id="eduHeading">
                        Education &amp; Achievements
                      </h2>
                    </div>
                  </div>

                  <div className="edu-grid" data-reveal-group>
                    <div className="edu-card" data-reveal-item>
                      <h3 className="edu-card__title">Education</h3>
                      {PORTFOLIO_DATA.education.map((edu) => (
                        <article className="edu-entry" key={edu.degree}>
                          <h4 className="edu-entry__degree">{edu.degree}</h4>
                          <p className="edu-entry__school">{edu.institution}</p>
                          {(edu.period || edu.detail) && (
                            <div className="edu-entry__meta">
                              {edu.period && <span>{edu.period}</span>}
                              {edu.detail && <span>{edu.detail}</span>}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>

                    <div className="edu-card" data-reveal-item>
                      <h3 className="edu-card__title">Hackathon &amp; Achievements</h3>
                      <ul className="ach-list">
                        {PORTFOLIO_DATA.achievements.map((item) => (
                          <li className="ach-item" key={item.highlight}>
                            <span className="ach-dot" aria-hidden="true" />
                            <span>
                              {item.prefix}
                              <strong>{item.highlight}</strong>
                              {item.suffix}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* 6. CONTACT & FOOTER */}
              <section
                className="contact-section"
                id="contact"
                aria-labelledby="contactHeading"
              >
                <div className="container">
                  <div className="contact-banner" data-reveal-section>
                    <div>
                      <h2 className="contact-title" id="contactHeading">
                        {PORTFOLIO_DATA.contact.heading}
                      </h2>
                      <p className="contact-desc">{PORTFOLIO_DATA.contact.description}</p>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                        className="pill-cta pill-cta--light"
                      >
                        <span>Send an Email</span>
                        <span className="pill-cta__circle" aria-hidden="true">
                          &#8594;
                        </span>
                      </a>
                    </div>

                    <div className="contact-details">
                      <ul className="contact-list">
                        {PORTFOLIO_DATA.contact.links.map((item) => (
                          <li key={item.label}>
                            <span className="contact-badge" aria-hidden="true">
                              {item.badge}
                            </span>
                            {item.href ? (
                              <a
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={item.external ? "noopener noreferrer" : undefined}
                              >
                                {item.label}
                              </a>
                            ) : item.isPlaceholder ? (
                              <span className="placeholder-text">{item.label}</span>
                            ) : (
                              <span>{item.label}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <footer className="site-footer">
                    <span>
                      {PORTFOLIO_DATA.name} &middot; {PORTFOLIO_DATA.role}
                    </span>
                    <a href="#top">Back to top &#8593;</a>
                  </footer>
                </div>
              </section>
            </main>
          </div>
        </>
      )}
    </>
  );
}

export default App;
