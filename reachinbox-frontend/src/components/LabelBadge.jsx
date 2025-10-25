import React from "react";
export default function LabelBadge({ label }) {
  return <span className={`label ${label.replaceAll(" ", "_")}`}>{label}</span>;
}
