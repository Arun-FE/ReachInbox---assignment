import { ImapFlow } from "imapflow";
import { simpleParser } from "mailparser";
import { indexEmail } from "./emailParser";
import { categorizeEmail } from "./emailCategorizer";
import { notifyIfInterested } from "./webhookService";
import { log } from "../utils/logger";
import { EmailDoc, AccountConfig } from "../models/types";

const clients: Record<string, ImapFlow> = {};

async function fetchRecentAndIndex(client: ImapFlow, accountId: string) {
  try {
    await client.mailboxOpen("INBOX");
    const since = new Date();
    since.setDate(since.getDate() - 30);
    // ImapFlow search examples: use client.search
    const lock = await client.getMailboxLock("INBOX");
    try {
      // Fetch the UIDs for messages since date
      for await (const message of client.fetch(
        { since: since.toISOString() },
        { source: true }
      )) {
        const parsed = await simpleParser(message.source!);
        const ai_label = await categorizeEmail(
          parsed.subject || "",
          parsed.text || ""
        );
        const doc: EmailDoc = {
          accountId,
          folder: "INBOX",
          subject: parsed.subject,
          from: parsed.from?.text,
          to: parsed.to?.text,
          body_text: parsed.text,
          body_html: parsed.html,
          date: parsed.date
            ? parsed.date.toISOString()
            : new Date().toISOString(),
          ai_label,
        };
        await indexEmail(doc);
        await notifyIfInterested(doc);
      }
    } finally {
      lock.release();
    }
  } catch (err) {
    log("fetchRecentAndIndex error", err);
  }
}

export async function startImapConnection(account: AccountConfig) {
  if (clients[account.id]) {
    log("IMAP client already running for", account.id);
    return;
  }

  const client = new ImapFlow({
    host: account.host,
    port: account.port,
    secure: account.secure,
    auth: account.auth,
  });

  await client.connect();
  clients[account.id] = client;
  log("Connected IMAP", account.id);

  // initial fetch last 30 days
  fetchRecentAndIndex(client, account.id);

  // IDLE: listen for new messages
  client.on("exists", async () => {
    log("IMAP exists triggered for", account.id);
    try {
      const lock = await client.getMailboxLock("INBOX");
      try {
        // fetch recent message(s)
        for await (const message of client.fetch("1:*", { source: true })) {
          try {
            const parsed = await simpleParser(message.source!);
            const ai_label = await categorizeEmail(
              parsed.subject || "",
              parsed.text || ""
            );
            const doc: EmailDoc = {
              accountId: account.id,
              folder: "INBOX",
              subject: parsed.subject,
              from: parsed.from?.text,
              to: parsed.to?.text,
              body_text: parsed.text,
              body_html: parsed.html,
              date: parsed.date
                ? parsed.date.toISOString()
                : new Date().toISOString(),
              ai_label,
            };
            await indexEmail(doc);
            await notifyIfInterested(doc);
          } catch (e) {
            log("Error parsing new message", e);
          }
        }
      } finally {
        lock.release();
      }
    } catch (err) {
      log("exists handler error", err);
    }
  });
}

export async function stopAllConnections() {
  for (const id of Object.keys(clients)) {
    try {
      await clients[id].logout();
      delete clients[id];
      log("Logged out", id);
    } catch (err) {
      log("logout error", err);
    }
  }
}
