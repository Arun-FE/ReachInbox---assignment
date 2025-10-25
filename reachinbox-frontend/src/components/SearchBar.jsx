import React from "react";

export default function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
      <input
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search emails..."
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}
