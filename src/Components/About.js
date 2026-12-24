import React from "react";

export default function About({ data }) {
  if (!data) return null;
  const { city, state } = data.address;

  return (
    <section id="about" className="section alt">
      <div className="wrap narrow" data-reveal>
        <h2>About me</h2>
        <p className="lead">{data.bio}</p>
        <p className="company">
          {city}, {state}
          {data.email && <> · <a href={`mailto:${data.email}`}>{data.email}</a></>}
          {data.phone && <> · <a href={`tel:${data.phone}`}>{data.phone}</a></>}
        </p>
      </div>
    </section>
  );
}
