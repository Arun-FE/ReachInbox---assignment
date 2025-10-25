import React from "react";
import EmailItem from "./EmailItem";

export default function EmailList({ emails }) {
  if (!emails) return <div>Loading...</div>;
  if (emails.length === 0) return <div>No emails found</div>;
  return (
    <div className="email-list">
      {emails.map((e, idx) => (
        <EmailItem key={idx} email={e} />
      ))}
    </div>
  );
}
