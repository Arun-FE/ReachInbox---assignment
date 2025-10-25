import { Request, Response } from "express";
import {
  startImapConnection,
  stopAllConnections,
} from "../services/imapService";
import { log } from "../utils/logger";

export async function startSync(req: Request, res: Response) {
  const { accounts } = req.body;
  if (!Array.isArray(accounts))
    return res.status(400).json({ error: "accounts required" });
  try {
    for (const acc of accounts) {
      await startImapConnection(acc);
      log("Started IMAP for", acc.id);
    }
    res.json({ status: "started" });
  } catch (err: any) {
    res.status(500).json({ error: err.message || err });
  }
}

export async function stopSync(_req: Request, res: Response) {
  try {
    await stopAllConnections();
    res.json({ status: "stopped" });
  } catch (err: any) {
    res.status(500).json({ error: err.message || err });
  }
}
