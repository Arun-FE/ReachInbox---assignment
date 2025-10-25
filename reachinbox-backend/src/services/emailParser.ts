import { esClient, EMAIL_INDEX } from "../config/elastic";
import { EmailDoc } from "../models/types";
import { log } from "../utils/logger";

export async function indexEmail(doc: EmailDoc) {
  try {
    const indexed_at = new Date().toISOString();
    const result = await esClient.index({
      index: EMAIL_INDEX,
      document: { ...doc, indexed_at },
    });
    log(
      "Indexed email:",
      doc.subject || "-",
      (result as any).statusCode ?? "ok"
    );
    return result;
  } catch (err) {
    log("Index error", err);
    throw err;
  }
}
