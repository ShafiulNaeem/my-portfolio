"use client";

import { useMemo, useState } from "react";
import Icon from "./Icon";
import type { Project } from "@/lib/data";
import { domainOf, initials } from "@/lib/data";

const gradients = [
  "linear-gradient(135deg,#8b5cf6,#22d3ee)",
  "linear-gradient(135deg,#f472b6,#8b5cf6)",
  "linear-gradient(135deg,#22d3ee,#10b981)",
  "linear-gradient(135deg,#f59e0b,#ef4444)",
  "linear-gradient(135deg,#6366f1,#06b6d4)",
  "linear-gradient(135deg,#10b981,#3b82f6)",
];

export default function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");

  // Technology filter buttons are built from the JSON, most-used first
  const techs = useMemo(() => {
    const count = new Map<string, number>();
    projects.forEach((p) => p.tech.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
  }, [projects]);

  const list = filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <>
      <div className="filters reveal" role="group" aria-label="Filter projects by technology">
        {[["All", projects.length] as [string, number], ...techs].map(([t, n]) => (
          <button
            key={t}
            className={`filter${filter === t ? " active" : ""}`}
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
          >
            {t}
            <span className="count">{n}</span>
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {list.map((p) => {
          const i = projects.indexOf(p);
          return (
            <article className="card project" key={p.url} style={{ animationDelay: `${(list.indexOf(p) % 6) * 60}ms` }}>
              <div
                className={`project-thumb${p.image ? " has-image" : ""}${p.imageFit === "contain" ? " is-logo" : ""}`}
                style={{ ["--thumb" as string]: gradients[i % gradients.length] }}
              >
                {p.featured && <span className="badge-featured">★ Featured</span>}
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" decoding="async" />
                ) : (
                  <span className="project-initial" aria-hidden="true">
                    {initials(p.title)}
                  </span>
                )}
              </div>
              <div className="project-body">
                <div className="project-title">
                  <h3>
                    <a href={p.url} target="_blank" rel="noopener" className="stretched">
                      {p.title}
                    </a>
                  </h3>
                  <span className="project-link" aria-hidden="true">
                    <Icon name="external" />
                  </span>
                </div>
                <p className="project-domain">{domainOf(p.url)}</p>
                <p className="project-desc">{p.description}</p>
                <ul className="chips" aria-label="Technologies">
                  {p.tech.map((t) => (
                    <li className="chip sm" key={t}>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
