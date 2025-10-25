import React from "react";

export default function EmailItem({ email }) {
  const label = email.ai_label || "Not Interested";
  return (
    <div className="email-card">
      <div className="email-subject">{email.subject || "(no subject)"}</div>
      <div className="email-meta">
        From: {email.from} —{" "}
        {new Date(email.date || Date.now()).toLocaleString()}
      </div>
      <div style={{ marginTop: 8 }}>
        {(email.body_text || "").slice(0, 200)}
        {(email.body_text || "").length > 200 ? "..." : ""}
      </div>
      <div style={{ marginTop: 8 }}>
        <span className={`label ${label.replaceAll(" ", "_")}`}>{label}</span>
      </div>
    </div>
  );
}
