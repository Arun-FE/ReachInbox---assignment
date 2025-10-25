import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const WEBHOOK_SITE = process.env.WEBHOOK_SITE_URL || "";

export async function callExternalWebhook(payload: any) {
  if (!WEBHOOK_SITE) return;
  try {
    await axios.post(WEBHOOK_SITE, payload);
  } catch (err: any) {
    console.error("Webhook error", err?.message || err);
  }
}
