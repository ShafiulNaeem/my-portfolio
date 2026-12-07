import Icon from "@/components/Icon";
import Nav from "@/components/Nav";
import Typed from "@/components/Typed";
import Projects from "@/components/Projects";
import Effects from "@/components/Effects";
import { data } from "@/lib/data";

const { profile, skills, experience, projects, openSource, education, languages, interests } = data;

function SectionTitle({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="section-title reveal">
      <span className="mono">{n}.</span> {children}
    </h2>
  );
}

function Socials({ className }: { className: string }) {
  return (
    <div className={className}>
      {profile.socials.map((s) => (
        <a
          key={s.url}
          className="social"
          href={s.url}
          aria-label={s.label}
          title={s.label}
          {...(s.url.startsWith("http") ? { target: "_blank", rel: "noopener me" } : {})}
        >
          <Icon name={s.icon} />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  const stats = [
    { num: profile.yearsOfExperience, label: "Years of experience" },
    { num: `${projects.length}+`, label: "Projects shipped" },
    { num: String(experience.length), label: "Companies" },
    { num: String(openSource.length), label: "Open-source packages" },
  ];

  const firstTech = [...new Set(skills.flatMap((s) => s.items))].slice(0, 4);

  const info = [
    { icon: "location", label: "Location", value: profile.location },
    { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: "globe", label: "Languages", value: languages.join(", ") },
    { icon: "heart", label: "Interests", value: interests.join(" · ") },
  ];

  const contacts = [
    { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    ...(profile.phone
      ? [{ icon: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` }]
      : []),
    ...(profile.whatsapp
      ? [{ icon: "whatsapp", label: "WhatsApp", value: "Chat on WhatsApp", href: `https://wa.me/${profile.whatsapp}` }]
      : []),
    { icon: "location", label: "Location", value: profile.location },
  ];

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />
      <Nav logo={profile.name.split(" ").map((w) => w[0]).join("")} />

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="container hero-inner">
            <div className="hero-text intro">
              {profile.available && (
                <p className="hero-status">
                  <span className="dot" /> Available for new opportunities
                </p>
              )}
              <p className="hero-hello mono">Hi, my name is</p>
              <h1 className="hero-name">
                {profile.name.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="grad-text">{profile.name.split(" ").slice(-1)}</span>
              </h1>
              <p className="hero-role">
                I&apos;m a <Typed words={profile.roles} />
              </p>
              <p className="hero-summary">{profile.summary}</p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View my work <Icon name="arrow" />
                </a>
                {profile.resume && (
                  <a href={profile.resume} className="btn btn-ghost" download>
                    <Icon name="download" /> Download CV
                  </a>
                )}
              </div>
              <Socials className="hero-socials" />
            </div>

            <div className="hero-visual intro intro-2">
              <div className="avatar-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.photo} alt={`${profile.name}, ${profile.title}`} width={340} height={340} fetchPriority="high" />
              </div>
              <div className="code-card mono" aria-hidden="true">
                <div className="code-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <pre>
                  <span className="tk-k">const</span> engineer = {"{\n"}
                  {"  "}name: <span className="tk-s">&quot;{profile.name.split(" ")[0]}&quot;</span>,{"\n"}
                  {"  "}stack: [{firstTech.map((t, i) => (
                    <span key={t}>
                      <span className="tk-s">&quot;{t}&quot;</span>
                      {i < firstTech.length - 1 ? ", " : ""}
                      {i === 1 ? "\n           " : ""}
                    </span>
                  ))}],{"\n"}
                  {"  "}coffee: <span className="tk-p">Infinity</span>
                  {"\n"}
                  {"};"}
                </pre>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="stats intro intro-3">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat-num grad-text">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="container">
            <SectionTitle n="01">About Me</SectionTitle>
            <div className="about-grid">
              <div className="card about-text reveal">
                {profile.about.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <aside className="card info-card reveal">
                <h3>Quick info</h3>
                <ul className="info-list">
                  {info.map((it) => (
                    <li key={it.label}>
                      <span className="info-ico">
                        <Icon name={it.icon} />
                      </span>
                      <div>
                        <div className="info-label">{it.label}</div>
                        <div className="info-value">{it.href ? <a href={it.href}>{it.value}</a> : it.value}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="container">
            <SectionTitle n="02">Skills &amp; Tools</SectionTitle>
            <div className="skills-grid">
              {skills.map((g) => (
                <div className="card skill-card reveal" key={g.category}>
                  <div className="skill-head">
                    <span className="skill-ico">
                      <Icon name={g.icon} />
                    </span>
                    <div>
                      <h3>{g.category}</h3>
                      <small>{g.items.length} skills</small>
                    </div>
                  </div>
                  <ul className="chips">
                    {g.items.map((s) => (
                      <li className="chip" key={s}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section" id="experience">
          <div className="container">
            <SectionTitle n="03">Experience</SectionTitle>
            <div className="timeline">
              {experience.map((j) => (
                <article className={`card tl-item reveal${j.end === "Present" ? " current" : ""}`} key={j.company + j.start}>
                  <span className="tl-dot" aria-hidden="true" />
                  <div className="tl-head">
                    <div>
                      <h3 className="tl-role">{j.role}</h3>
                      <div className="tl-company">{j.company}</div>
                    </div>
                    <span className="tl-date">
                      {j.start} — {j.end}
                    </span>
                  </div>
                  <ul className="tl-points">
                    {j.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="container">
            <SectionTitle n="04">Projects</SectionTitle>
            <p className="section-sub reveal">Live products I&apos;ve built and shipped. Filter by technology:</p>
            <Projects projects={projects} />
          </div>
        </section>

        {/* OPEN SOURCE */}
        <section className="section" id="opensource">
          <div className="container">
            <SectionTitle n="05">Open Source</SectionTitle>
            <div className="os-grid">
              {openSource.map((o) => (
                <article className="card os-card reveal" key={o.title}>
                  <div className="os-top">
                    <span className="skill-ico">
                      <Icon name="github" />
                    </span>
                    <span className="project-link" aria-hidden="true">
                      <Icon name="external" />
                    </span>
                  </div>
                  <h3>
                    <a href={o.url} target="_blank" rel="noopener" className="stretched">
                      {o.title}
                    </a>
                  </h3>
                  <p>{o.description}</p>
                  <ul className="chips">
                    {o.tech.map((t) => (
                      <li className="chip sm" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section" id="education">
          <div className="container">
            <SectionTitle n="06">Education</SectionTitle>
            <div className="edu-grid">
              {education.map((e) => (
                <div className="card edu-card reveal" key={e.institution}>
                  <span className="skill-ico">
                    <Icon name="graduation" />
                  </span>
                  <h3>{e.institution}</h3>
                  <p>{e.degree}</p>
                  <span className="edu-year">{e.year}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="container contact-inner reveal">
            <p className="mono accent">07. What&apos;s next?</p>
            <h2 className="contact-title">
              Let&apos;s build something <span className="grad-text">together</span>
            </h2>
            <p className="contact-text">
              I&apos;m open to full-time roles, freelance projects and collaborations. Whether you have a question or a
              project in mind, my inbox is always open.
            </p>
            <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
              Say hello <Icon name="arrow" />
            </a>
            <div className="contact-cards">
              {contacts.map((c) => (
                <div className="card contact-card" key={c.label}>
                  <span className="info-ico">
                    <Icon name={c.icon} />
                  </span>
                  <div>
                    <div className="info-label">{c.label}</div>
                    <div className="info-value">
                      {c.href ? (
                        <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                          {c.value}
                        </a>
                      ) : (
                        c.value
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Socials className="footer-socials" />
          <p className="mono">
            Designed &amp; built by {profile.name} · {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      <Effects />
    </>
  );
}
