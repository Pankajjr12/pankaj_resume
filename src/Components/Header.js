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

  const initials = data.name.split(" ").map((w) => w[0]).join("");
  const linkedin = data.social.find((s) => s.name === "linkedin");

  return (
    <>
      <nav className="nav">
        <div className="wrap nav-row">
          <a href="#home" className="logo">{initials}<span>.</span></a>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <ul id="nav-links" className={open ? "nav-links open" : "nav-links"}>
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <header id="home" className="hero">
      <ParticlesBg type="circle" bg={true} />
      <div className="wrap hero-grid">
        <div>
          {data.availability && <p className="badge">{data.availability}</p>}
          <h1>{data.name}</h1>
          <p className="role">{data.role}</p>
          <p className="pitch">{data.description}</p>
          <div className="actions">
            <a className="btn btn-primary" href={data.resumedownload} target="_blank" rel="noopener noreferrer">
              Download Resume
            </a>
            <a className="btn" href="#portfolio">View Projects</a>
          </div>
          <div className="quick-links">
            <a href={data.social.find((s) => s.name === "github").url} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            {linkedin && <a href={linkedin.url} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
            {data.project && <a href={data.project} target="_blank" rel="noopener noreferrer">Project document ↗</a>}
          </div>
        </div>

        <div className="hero-side">
          <div className="photo">
            {noPhoto ? (
              <span>{initials}</span>
            ) : (
              <img
                src={`images/${data.image}`}
                alt={data.name}
                onError={() => setNoPhoto(true)}
              />
            )}
          </div>
          <dl className="stack-card">
            {data.highlights.map((h) => (
              <div key={h.label}>
                <dt>{h.label}</dt>
                <dd>{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      </header>
    </>
  );
}
