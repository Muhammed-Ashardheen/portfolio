import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { ProjectVisual } from "./ProjectVisual";

gsap.registerPlugin(ScrollTrigger);

interface ProjectsPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

export function ProjectsPage({ onNavigateHome }: ProjectsPageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scopeEl = pageRef.current;
    if (!scopeEl) return;

    const ctx = gsap.context(() => {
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

        gsap.from("[data-projects-hero]", {
          opacity: 0.08,
          y: 16,
          duration: 0.62,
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
            stagger: 0.07,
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
  }, []);

  return (
    <div className="projects-page-shell" ref={pageRef}>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" ref={progressBarRef} />
      </div>

      <main id="mainContent" className="projects-page-main">
        {/* 1. TOP TITLE & SUBTEXT SECTION */}
        <section className="projects-hero" id="projects-top" aria-labelledby="projectsPageTitle">
          <div className="container">
            <div className="projects-hero__card">
              <div className="projects-hero__copy" data-projects-hero>
                <span className="section-kicker">{PORTFOLIO_DATA.projectsPage.kicker}</span>
                <h1 className="projects-hero__title" id="projectsPageTitle">
                  {PORTFOLIO_DATA.projectsPage.title}
                </h1>
                <p className="projects-hero__subtext">{PORTFOLIO_DATA.projectsPage.subtext}</p>

                <div className="projects-hero__actions">
                  <a
                    href="/#contact"
                    className="pill-cta pill-cta--accent"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome("contact");
                    }}
                  >
                    <span>Get in touch</span>
                    <span className="pill-cta__circle" aria-hidden="true">
                      &#8594;
                    </span>
                  </a>
                  <a
                    href="/"
                    className="ghost-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome("top");
                    }}
                  >
                    &#8592; Back to Home
                  </a>
                </div>
              </div>

              <div className="projects-hero__meta" data-projects-hero>
                <div className="meta-stat">
                  <span className="meta-stat__num">03</span>
                  <span className="meta-stat__label">Core Projects</span>
                </div>
                <div className="meta-stat">
                  <span className="meta-stat__num">02</span>
                  <span className="meta-stat__label">Internship Programs</span>
                </div>
                <div className="meta-stat">
                  <span className="meta-stat__num">10+</span>
                  <span className="meta-stat__label">Languages &amp; Tools</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ALL PROJECTS SHOWCASE */}
        <section className="section" aria-labelledby="allProjectsHeading">
          <div className="container">
            <div className="section-header-row" data-reveal-section>
              <div>
                <span className="section-kicker">Featured Work</span>
                <h2 className="section-heading" id="allProjectsHeading">
                  All Projects
                </h2>
              </div>
            </div>

            <div className="projects-showcase-list" data-reveal-group>
              {PORTFOLIO_DATA.projects.map((project) => (
                <article className="project-showcase-card" key={project.index} data-reveal-item>
                  {/* EDITABLE PLACEHOLDER: Replace ProjectVisual with screenshot <img> when available */}
                  <div className="project-showcase-card__media" aria-hidden="true">
                    <span className="project-card__index">{project.index}</span>
                    <ProjectVisual visualKey={project.visualKey} />
                  </div>

                  <div className="project-showcase-card__body">
                    <div className="project-showcase-card__meta">
                      <span className="project-card__role">{project.role}</span>
                      <span className="exp-card__badge">Project {project.index}</span>
                    </div>
                    <h3 className="project-showcase-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.description}</p>

                    <ul className="exp-card__bullets">
                      {project.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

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

        {/* 3. INTERNSHIP BUILDS & PRACTICAL WORK */}
        <section className="section section--bordered" aria-labelledby="internshipBuildsHeading">
          <div className="container">
            <div className="section-header-row" data-reveal-section>
              <div>
                <span className="section-kicker">Applied Experience</span>
                <h2 className="section-heading" id="internshipBuildsHeading">
                  Internship Projects &amp; Training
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
          </div>
        </section>

        {/* 4. CORE STACK, WORKFLOW & CONTACT CTA */}
        <section className="section section--bordered contact-section" aria-labelledby="stackCtaHeading">
          <div className="container">
            <div className="section-header-row" data-reveal-section>
              <div>
                <span className="section-kicker">Technical Foundation</span>
                <h2 className="section-heading" id="stackCtaHeading">
                  Stack &amp; Engineering Practices
                </h2>
              </div>
            </div>

            <div className="skills-grid" data-reveal-group>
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

            <div className="contact-banner projects-cta-banner" data-reveal-section>
              <div>
                <h2 className="contact-title">{PORTFOLIO_DATA.projectsPage.ctaHeading}</h2>
                <p className="contact-desc">{PORTFOLIO_DATA.projectsPage.ctaDescription}</p>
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
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FOOTER */}
            <footer className="site-footer">
              <span>
                {PORTFOLIO_DATA.name} &middot; {PORTFOLIO_DATA.role}
              </span>
              <div className="footer-links">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome("top");
                  }}
                >
                  Home
                </a>
                <a href="#projects-top">Back to top &#8593;</a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
