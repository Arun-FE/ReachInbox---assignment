import React from "react";

export default function Filters({ folder, setFolder, account, setAccount }) {
  return (
    <div className="filters" style={{ marginBottom: 12 }}>
      <select value={folder} onChange={(e) => setFolder(e.target.value)}>
        <option value="">All Folders</option>
        <option value="INBOX">INBOX</option>
        <option value="Sent">Sent</option>
      </select>

      <select value={account} onChange={(e) => setAccount(e.target.value)}>
        <option value="">All Accounts</option>
        <option value="acc1">acc1</option>
        <option value="acc2">acc2</option>
      </select>
    </div>
  );
}
