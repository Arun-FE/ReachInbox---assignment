import { useState } from "react";
import api from "../api/apiClient";

export default function useEmails() {
  const [emails, setEmails] = useState([]);
  async function fetchEmails(params) {
    const res = await api.get("/emails", { params });
    setEmails(res.data);
  }
  return { emails, fetchEmails, setEmails };
}
