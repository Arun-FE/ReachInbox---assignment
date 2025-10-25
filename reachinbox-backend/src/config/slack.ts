import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const SLACK_WEBHOOK = process.env.SLACK_WEBHOOK_URL || "";

export async function sendSlackMessage(text: string) {
  if (!SLACK_WEBHOOK) return;
  try {
    await axios.post(SLACK_WEBHOOK, { text });
  } catch (err: any) {
    console.error("Slack error", err?.message || err);
  }
}
