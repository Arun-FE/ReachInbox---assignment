import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import EmailList from "../components/EmailList";
import api from "../api/apiClient";

export default function InboxPage() {
  const [query, setQuery] = useState("");
  const [folder, setFolder] = useState("");
  const [account, setAccount] = useState("");
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchEmails() {
    setLoading(true);
    try {
      const res = await api.get("/emails", {
        params: { q: query, folder, account },
      });
      setEmails(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching emails");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="header">📬 ReachInbox — Onebox</div>
      <SearchBar query={query} setQuery={setQuery} onSearch={fetchEmails} />
      <Filters
        folder={folder}
        setFolder={setFolder}
        account={account}
        setAccount={setAccount}
      />
      <div style={{ marginTop: 12 }}>
        <button onClick={fetchEmails}>Refresh</button>
      </div>
      <div style={{ marginTop: 12 }}>
        {loading ? <div>Loading...</div> : <EmailList emails={emails} />}
      </div>
    </div>
  );
}
