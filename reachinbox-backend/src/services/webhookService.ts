import { EmailDoc } from "../models/types";
import { sendSlackMessage } from "../config/slack";
import { callExternalWebhook } from "../config/webhook";
import { log } from "../utils/logger";

export async function notifyIfInterested(email: EmailDoc) {
  if (!email.ai_label) return;
  if (email.ai_label === "Interested") {
    try {
      await sendSlackMessage(
        `📩 Interested: ${email.subject} — from ${email.from} (account ${email.accountId})`
      );
      await callExternalWebhook({ event: "interested_email", payload: email });
      log("Notified interested email");
    } catch (err) {
      log("notifyIfInterested error", err);
    }
  }
}
