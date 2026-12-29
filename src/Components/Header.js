import React, { useState } from "react";
import ParticlesBg from "particles-bg";

const LINKS = [
  ["Projects", "#portfolio"],
  ["Experience", "#resume"],
  ["Skills", "#skills"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Header({ data }) {
  const [open, setOpen] = useState(false);
  const [noPhoto, setNoPhoto] = useState(false);

  if (!data) return null;

  const name = data.name || "Developer";
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const social = Array.isArray(data.social) ? data.social : [];
  const github = social.find((item) => item.name === "github");
  const linkedin = social.find((item) => item.name === "linkedin");

  const highlights = Array.isArray(data.highlights) ? data.highlights : [];

  return (
    <>
      <nav className="nav">
        <div className="wrap nav-row">
          <a href="#home" className="logo">
            {initials}
            <span>.</span>
          </a>

          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((previous) => !previous)}
          >
            {open ? "Close" : "Menu"}
          </button>

          <ul id="nav-links" className={open ? "nav-links open" : "nav-links"}>
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <header id="home" className="hero">
        <div className="particles-layer" aria-hidden="true">
          <ParticlesBg type="circle" bg={true} />
        </div>

        <div className="wrap hero-grid">
          <div className="hero-content">
            {data.availability && <p className="badge">{data.availability}</p>}

            <h1>{name}</h1>

            <p className="role">{data.role || "Software Developer"}</p>

            <p className="pitch">{data.description || ""}</p>

            <div className="actions">
              {data.resumedownload && (
                <a
                  className="btn btn-primary"
                  href={data.resumedownload}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                </a>
              )}

              <a className="btn" href="#portfolio">
                View Projects
              </a>
            </div>

            <div className="quick-links">
              {github?.url && (
                <a href={github.url} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              )}

              {linkedin?.url && (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              )}

              {data.project && (
                <a
                  href={data.project}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Project document ↗
                </a>
              )}
            </div>
          </div>

          <div className="hero-side">
            <div className="photo">
              {noPhoto || !data.image ? (
                <span>{initials}</span>
              ) : (
                <img
                  src={`images/${data.image}`}
                  alt={name}
                  onError={() => setNoPhoto(true)}
                />
              )}
            </div>

            <dl className="stack-card">
              {highlights.map((highlight, index) => (
                <div key={highlight.label || index}>
                  <dt>{highlight.label}</dt>
                  <dd>{highlight.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>
    </>
  );
}
