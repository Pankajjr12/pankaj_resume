import React, { useCallback, useEffect, useState } from "react";
import "./App.css";

import Header from "./Components/Header";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Portfolio from "./Components/Portfolio";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await fetch(`${process.env.PUBLIC_URL}/resumeData.json`);
      if (!res.ok) throw new Error("Unable to load resume data");
      setData(await res.json());
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Fade sections in as they scroll into view.
  useEffect(() => {
    if (!data || !("IntersectionObserver" in window)) return;
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal-wait");
          io.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => {
      el.classList.add("reveal-wait");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [data]);

  if (error) {
    return (
      <div className="state">
        <h2>Unable to load portfolio</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={load}>Retry</button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="state">
        <div className="loader" />
        <p>Loading portfolio…</p>
      </div>
    );
  }

  return (
    <>
      <Header data={data.main} />
      <main>
        <Portfolio data={data.portfolio} />
        <Resume data={data.resume} />
        <About data={data.main} />
        <Contact data={data.main} />
      </main>
      <Footer data={data.main} />
    </>
  );
}
