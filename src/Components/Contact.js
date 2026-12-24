import React, { useState } from "react";

// Fill these in from your EmailJS dashboard. The form stays hidden until you do.
const SERVICE_ID = "service_hf16lp7";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY = "YOUR_USER_ID";

const READY = !TEMPLATE_ID.startsWith("YOUR_") && !PUBLIC_KEY.startsWith("YOUR_");
const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function Contact({ data }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  if (!data) return null;

  const linkedin = data.social.find((s) => s.name === "linkedin");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: form,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setForm(EMPTY);
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("failed");
    }
  };

  const field = (name, label, props = {}) => (
    <label className={props.full ? "full" : ""}>
      {label}
      {props.full && name === "message" ? (
        <textarea name={name} rows="5" required value={form[name]} onChange={change} />
      ) : (
        <input name={name} type={props.type || "text"} required={!props.optional} value={form[name]} onChange={change} />
      )}
    </label>
  );

  return (
    <section id="contact" className="section contact">
      <div className="wrap narrow">
        <h2>Let’s work together</h2>
        <p className="lead">{data.contactmessage}</p>
        <div className="actions center">
          {data.email && <a className="btn btn-primary" href={`mailto:${data.email}`}>Email me</a>}
          {linkedin && (
            <a className="btn btn-primary" href={linkedin.url} target="_blank" rel="noopener noreferrer">
              Message on LinkedIn
            </a>
          )}
        </div>

        {READY && (
          <form onSubmit={submit}>
            {field("name", "Name")}
            {field("email", "Email", { type: "email" })}
            {field("subject", "Subject", { full: true, optional: true })}
            {field("message", "Message", { full: true })}
            <button className="btn btn-primary full" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p className="full" role="status">
              {status === "sent" && "Thanks, your message was sent."}
              {status === "failed" && "Message not sent. Please try LinkedIn instead."}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
