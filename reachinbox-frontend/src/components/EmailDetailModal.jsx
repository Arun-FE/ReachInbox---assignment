import React from "react";

export default function EmailDetailModal({ email, onClose }) {
  if (!email) return null;
  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>Close</button>
        <h3>{email.subject}</h3>
        <div>From: {email.from}</div>
        <div>To: {email.to}</div>
        <div
          dangerouslySetInnerHTML={{
            __html: email.body_html || email.body_text || "",
          }}
        />
      </div>
    </div>
  );
}
