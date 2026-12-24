import React from "react";

const WORK_DOC =
  "https://docs.google.com/document/d/1am9GqSEK3X0OBw1f2mMYDhACxuxIkvsqdga3qfwS--Y/edit?tab=t.0";

export default function Resume({ data }) {
  if (!data) return null;

  return (
    <>
      <section id="resume" className="section alt">
        <div className="wrap">
          <h2>Experience</h2>
          <ol className="timeline">
            {data.work.map((job) => (
              <li key={job.company} data-reveal>
                <p className="when">{job.years}</p>
                <div>
                  <h3>{job.title}</h3>
                  <p className="company">{job.company}</p>
                  <p>{job.description}</p>
                  {job.tech && (
                    <ul className="chips">
                      {job.tech.split(",").map((t) => (
                        <li key={t}>{t.trim().replace(/\.$/, "")}</li>
                      ))}
                    </ul>
                  )}
                  {job.company.startsWith("Self-Employed") && (
                    <a className="card-link" href={WORK_DOC} target="_blank" rel="noopener noreferrer">
                      View work ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="wrap">
          <h2>Skills</h2>
          <div className="skill-grid">
            {data.skillGroups.map((g) => (
              <div className="skill-box" key={g.title} data-reveal>
                <h3>{g.title}</h3>
                <ul className="chips">
                  {g.items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="sub">Education</h2>
          <div className="skill-grid two">
            {data.education.map((e) => (
              <div className="skill-box" key={e.school} data-reveal>
                <h3>{e.degree}</h3>
                <p className="company">{e.school} · {e.graduated}</p>
                <p>{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
