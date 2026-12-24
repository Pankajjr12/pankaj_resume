import React, { useState } from "react";

const FILTERS = ["All", "React", "Angular", "Next.js", "Spring Boot", "Node.js"];
const FIRST = 6;

function Card({ project }) {
  const [broken, setBroken] = useState(false);
  return (
    <article className="card">
      <a className="shot" href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        {broken ? (
          <span>{project.title}</span>
        ) : (
          <img
            src={`/images/${project.image}`}
            alt=""
            loading="lazy"
            onError={() => setBroken(true)}
          />
        )}
      </a>
      <div className="card-body">
        <h3>{project.title}</h3>
        <p>{project.category}</p>
        <ul className="chips">
          {project.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <a className="card-link" href={project.url} target="_blank" rel="noopener noreferrer">
          Open project <span className="sr-only">{project.title}</span>↗
        </a>
      </div>
    </article>
  );
}

export default function Portfolio({ data }) {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  if (!data) return null;

  const matches = data.projects.filter((p) => filter === "All" || p.tags.includes(filter));
  const visible = showAll ? matches : matches.slice(0, FIRST);

  return (
    <section id="portfolio" className="section">
      <div className="wrap">
        <h2>Selected projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={f === filter ? "active" : ""}
              aria-pressed={f === filter}
              onClick={() => { setFilter(f); setShowAll(false); }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="grid">
          {visible.map((p) => <Card key={p.title} project={p} />)}
        </div>
        {matches.length > FIRST && (
          <p className="center">
            <button className="btn" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show fewer" : `Show all ${matches.length} projects`}
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
