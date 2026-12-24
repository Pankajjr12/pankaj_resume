import React from "react";

export default function Footer({ data }) {
  if (!data) return null;
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p>© {new Date().getFullYear()} {data.name}</p>
        <ul>
          {data.social.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
            </li>
          ))}
        </ul>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
